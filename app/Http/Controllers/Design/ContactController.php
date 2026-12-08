<?php

namespace App\Http\Controllers\Design;

use App\Http\Controllers\Controller;
use App\Http\Requests\Design\StoreContactRequest;
use App\Models\Contact;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Throwable;

class ContactController extends Controller
{
    public function store(StoreContactRequest $request): RedirectResponse
    {
        $payload = $request->sanitizedPayload();

        $contact = DB::transaction(function () use ($payload) {
            return Contact::create([
                'name' => $payload['name'],
                'email' => $payload['email'],
                'message' => $payload['message'],
                'read_at' => null,
            ]);
        });

        $token = config('services.telegram.bot_token');
        $chatId = config('services.telegram.chat_id');

        if ($token && $chatId) {
            try {
                $timestamp = $contact->created_at?->format('M d, Y · H:i') ?? now()->format('M d, Y · H:i');
                $safeName = e($contact->name);
                $safeEmail = e($contact->email);
                $safeMessage = e($contact->message);
                $dashboardUrl = e(url('/messages'));

                $text = implode("\n", [
                    '📬 <b>New Contact Inquiry</b>',
                    '━━━━━━━━━━━━━━━━━━━━',
                    "<b>From:</b> {$safeName}",
                    "<b>Email:</b> {$safeEmail}",
                    "<b>Received:</b> {$timestamp}",
                    '',
                    '<b>Message:</b>',
                    "<blockquote>{$safeMessage}</blockquote>",
                    '━━━━━━━━━━━━━━━━━━━━',
                    "🔗 <a href=\"{$dashboardUrl}\">Open Dashboard Messages</a>",
                ]);

                Http::timeout(5)
                    ->post("https://api.telegram.org/bot{$token}/sendMessage", [
                        'chat_id' => $chatId,
                        'text' => $text,
                        'parse_mode' => 'HTML',
                        'disable_web_page_preview' => true,
                    ])
                    ->throw();
            } catch (Throwable $e) {
                Log::warning('Telegram contact notification failed', [
                    'contact_id' => $contact->id,
                    'error' => $e->getMessage(),
                ]);
            }
        }

        flash()
            ->use('theme.amber')
            ->success('Your message has been sent successfully! I will get back to you within 24 hours.');

        return redirect()->route('home');
    }
}
