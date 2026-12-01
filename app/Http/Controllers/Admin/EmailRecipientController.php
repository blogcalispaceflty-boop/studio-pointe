<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\EmailRecipient;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class EmailRecipientController extends Controller
{
    /**
     * List all configured email recipients.
     */
    public function index(): JsonResponse
    {
        $recipients = EmailRecipient::orderBy('id', 'asc')->get();

        return response()->json([
            'data' => $recipients,
            'active_count' => $recipients->where('is_active', true)->count(),
            'total' => $recipients->count(),
        ]);
    }

    /**
     * Create a new email recipient.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'                  => ['required', 'string', 'max:150'],
            'email'                 => ['required', 'email', 'max:255'],
            'role'                  => ['nullable', 'string', 'max:100'],
            'is_active'             => ['boolean'],
            'receive_all_inquiries' => ['boolean'],
            'notes'                 => ['nullable', 'string', 'max:1000'],
        ]);

        $recipient = EmailRecipient::create([
            'name'                  => $validated['name'],
            'email'                 => $validated['email'],
            'role'                  => $validated['role'] ?? 'General',
            'is_active'             => $request->boolean('is_active', true),
            'receive_all_inquiries' => $request->boolean('receive_all_inquiries', true),
            'notes'                 => $validated['notes'] ?? null,
        ]);

        return response()->json([
            'message'   => 'Email recipient added successfully.',
            'recipient' => $recipient,
        ], 201);
    }

    /**
     * Update an existing recipient.
     */
    public function update(Request $request, EmailRecipient $recipient): JsonResponse
    {
        $validated = $request->validate([
            'name'                  => ['required', 'string', 'max:150'],
            'email'                 => ['required', 'email', 'max:255'],
            'role'                  => ['nullable', 'string', 'max:100'],
            'is_active'             => ['boolean'],
            'receive_all_inquiries' => ['boolean'],
            'notes'                 => ['nullable', 'string', 'max:1000'],
        ]);

        $recipient->update([
            'name'                  => $validated['name'],
            'email'                 => $validated['email'],
            'role'                  => $validated['role'] ?? $recipient->role,
            'is_active'             => $request->has('is_active') ? $request->boolean('is_active') : $recipient->is_active,
            'receive_all_inquiries' => $request->has('receive_all_inquiries') ? $request->boolean('receive_all_inquiries') : $recipient->receive_all_inquiries,
            'notes'                 => array_key_exists('notes', $validated) ? $validated['notes'] : $recipient->notes,
        ]);

        return response()->json([
            'message'   => 'Recipient updated successfully.',
            'recipient' => $recipient,
        ]);
    }

    /**
     * Toggle the active status of an email recipient.
     */
    public function toggle(EmailRecipient $recipient): JsonResponse
    {
        $recipient->is_active = ! $recipient->is_active;
        $recipient->save();

        return response()->json([
            'message'   => $recipient->is_active ? 'Recipient activated.' : 'Recipient deactivated.',
            'recipient' => $recipient,
        ]);
    }

    /**
     * Delete an email recipient.
     */
    public function destroy(EmailRecipient $recipient): JsonResponse
    {
        $recipient->delete();

        return response()->json([
            'message' => 'Recipient removed successfully.',
        ]);
    }
}
