<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\EmailHistory;
use App\Models\EmailRecipient;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class EmailHistoryController extends Controller
{
    /**
     * Paginated email history and statistics.
     */
    public function index(): JsonResponse
    {
        $emails = EmailHistory::query()
            ->latest()
            ->paginate(10);

        return response()->json(
            array_merge($emails->toArray(), [
                'unread_count' => EmailHistory::where(
                    'is_read',
                    false
                )->count(),

                'sent_count' => EmailHistory::where(
                    'delivery_status',
                    'sent'
                )->count(),

                'failed_count' => EmailHistory::where(
                    'delivery_status',
                    'failed'
                )->count(),

                'not_attempted_count' => EmailHistory::where(
                    'delivery_status',
                    'not_attempted'
                )->count(),
            ])
        );
    }

    /**
     * Mark an inquiry as read.
     */
    public function markRead(EmailHistory $email): JsonResponse
    {
        if (!$email->is_read) {
            $email->update([
                'is_read' => true,
                'read_at' => now(),
            ]);
        }

        return response()->json([
            'message' => 'Message marked as read.',
            'data'    => $email->fresh(),
        ]);
    }

    /**
     * Manually resend notification email for an inquiry.
     */
    public function resend(EmailHistory $email): JsonResponse
    {
        $recipients = EmailRecipient::where('is_active', true)
            ->pluck('email')
            ->filter(fn ($e) => filter_var($e, FILTER_VALIDATE_EMAIL))
            ->values()
            ->toArray();

        if (empty($recipients)) {
            $fallback = config('mail.from.address') ?: env('ADMIN_EMAIL');
            if ($fallback && filter_var($fallback, FILTER_VALIDATE_EMAIL)) {
                $recipients = [$fallback];
            }
        }

        if (empty($recipients)) {
            return response()->json([
                'success' => false,
                'message' => 'No active email recipients are configured.',
            ], 422);
        }

        $recipientList = implode(', ', $recipients);

        try {
            $subject = 'Studio-Pointe Inquiry [Resent]: ' . $email->subject;

            $body = "Inquiry Notification (Manual Resend)\n"
                  . "=============================================\n\n"
                  . "Sender Details:\n"
                  . "  Name:    " . $email->name . "\n"
                  . "  Email:   " . $email->email . "\n"
                  . "  Phone:   " . ($email->phone ?: 'Not provided') . "\n"
                  . "  Subject: " . $email->subject . "\n"
                  . "  Date:    " . $email->created_at->toDayDateTimeString() . "\n\n"
                  . "Message:\n"
                  . "---------------------------------------------\n"
                  . $email->message . "\n"
                  . "---------------------------------------------\n\n"
                  . "Routed to: " . $recipientList;

            Mail::raw($body, function ($mail) use ($email, $recipients, $subject) {
                $mail->to($recipients)
                    ->replyTo($email->email, $email->name)
                    ->subject($subject);
            });

            $email->update([
                'delivery_status'  => 'sent',
                'recipient_emails' => $recipientList,
                'sent_at'          => now(),
                'delivery_error'   => null,
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Notification email sent successfully to ' . $recipientList,
                'data'    => $email->fresh(),
            ]);

        } catch (\Throwable $e) {
            Log::error('Inquiry resend failed', [
                'email_id' => $email->id,
                'error'    => $e->getMessage(),
            ]);

            $email->update([
                'delivery_status'  => 'failed',
                'recipient_emails' => $recipientList,
                'sent_at'          => null,
                'delivery_error'   => $e->getMessage(),
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Failed to send email: ' . $e->getMessage(),
                'data'    => $email->fresh(),
            ], 500);
        }
    }
}
