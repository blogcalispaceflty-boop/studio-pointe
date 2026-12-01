<?php

namespace App\Http\Controllers;

use App\Models\Inquiry;
use App\Models\EmailHistory;
use App\Models\EmailRecipient;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class InquiryController extends Controller
{
    /**
     * Store a new contact inquiry and dispatch notification email.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'    => ['required', 'string', 'max:150'],
            'email'   => ['required', 'email', 'max:255'],
            'phone'   => ['nullable', 'string', 'max:30'],
            'subject' => ['nullable', 'string', 'max:150'],
            'message' => ['required', 'string', 'max:5000'],
        ]);

        $validated['subject'] = $validated['subject'] ?: 'General Inquiry';

        // 1. Save Inquiry and EmailHistory in a transaction
        try {
            $history = DB::transaction(function () use ($validated) {
                Inquiry::create($validated);

                return EmailHistory::create([
                    'name'            => $validated['name'],
                    'email'           => $validated['email'],
                    'phone'           => $validated['phone'] ?? null,
                    'subject'         => $validated['subject'],
                    'message'         => $validated['message'],
                    'is_read'         => false,
                    'delivery_status' => 'not_attempted',
                ]);
            });
        } catch (\Throwable $e) {
            Log::error('Inquiry database save failed', [
                'error' => $e->getMessage(),
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Unable to save inquiry. Please try again.',
            ], 500);
        }

        // 2. Determine who receives this notification email
        $recipients = EmailRecipient::where('is_active', true)
            ->pluck('email')
            ->filter(fn ($email) => filter_var($email, FILTER_VALIDATE_EMAIL))
            ->values()
            ->toArray();

        // Fallback to configured admin/mail address if no active recipient in DB
        if (empty($recipients)) {
            $fallback = config('mail.from.address') ?: env('ADMIN_EMAIL');
            if ($fallback && filter_var($fallback, FILTER_VALIDATE_EMAIL)) {
                $recipients = [$fallback];
            }
        }

        if (empty($recipients)) {
            $history->update([
                'delivery_status' => 'not_attempted',
                'delivery_error'  => 'No active email recipients configured',
            ]);

            return response()->json([
                'success'             => true,
                'message'             => 'Your inquiry has been received successfully.',
                'notification_status' => 'not_attempted',
            ], 201);
        }

        $recipientList = implode(', ', $recipients);

        // 3. Attempt to send email via configured mailer
        try {
            $emailSubject = 'Studio-Pointe Inquiry: ' . $validated['subject'];

            $body = "New Inquiry Received from Studio-Pointe Website\n"
                  . "=============================================\n\n"
                  . "Sender Details:\n"
                  . "  Name:    " . $validated['name'] . "\n"
                  . "  Email:   " . $validated['email'] . "\n"
                  . "  Phone:   " . ($validated['phone'] ?: 'Not provided') . "\n"
                  . "  Subject: " . $validated['subject'] . "\n"
                  . "  Date:    " . now()->toDayDateTimeString() . "\n\n"
                  . "Message:\n"
                  . "---------------------------------------------\n"
                  . $validated['message'] . "\n"
                  . "---------------------------------------------\n\n"
                  . "This message was automatically routed to: " . $recipientList;

            Mail::raw($body, function ($mail) use ($validated, $recipients, $emailSubject) {
                $mail->to($recipients)
                    ->replyTo($validated['email'], $validated['name'])
                    ->subject($emailSubject);
            });

            $history->update([
                'delivery_status'  => 'sent',
                'recipient_emails' => $recipientList,
                'sent_at'          => now(),
                'delivery_error'   => null,
            ]);

            Log::info('Inquiry notification email sent successfully', [
                'history_id' => $history->id,
                'recipients' => $recipientList,
            ]);

            return response()->json([
                'success'             => true,
                'message'             => 'Your inquiry has been received and sent to our team!',
                'notification_status' => 'sent',
            ], 201);

        } catch (\Throwable $e) {
            Log::error('Inquiry email send failed', [
                'history_id' => $history->id,
                'recipients' => $recipientList,
                'error'      => $e->getMessage(),
            ]);

            $history->update([
                'delivery_status'  => 'failed',
                'recipient_emails' => $recipientList,
                'sent_at'          => null,
                'delivery_error'   => $e->getMessage(),
            ]);

            return response()->json([
                'success'             => true,
                'message'             => 'Your inquiry has been saved, but email dispatch failed.',
                'notification_status' => 'failed',
            ], 201);
        }
    }
}
