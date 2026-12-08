<?php

namespace App\Http\Requests\Design;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Validation\ValidationException;

class StoreContactRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'name' => $this->normalizeSingleLine((string) $this->input('name', ''), 255),
            'email' => mb_strtolower(trim($this->stripControlChars((string) $this->input('email', '')))),
            'message' => $this->normalizeMultiline((string) $this->input('message', ''), 2000),
        ]);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'min:2', 'max:255'],
            'email' => ['required', 'string', 'email:rfc', 'max:255'],
            'message' => ['required', 'string', 'min:10', 'max:2000'],
        ];
    }

    protected function passedValidation(): void
    {
        $key = 'contact-form:'.sha1((string) $this->ip());
        $maxAttempts = 5;

        if (RateLimiter::tooManyAttempts($key, $maxAttempts)) {
            $seconds = RateLimiter::availableIn($key);

            throw ValidationException::withMessages([
                'message' => "Too many messages sent. Please try again in {$seconds} seconds.",
            ]);
        }

        RateLimiter::hit($key, 60);
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Full name is required.',
            'name.min' => 'Full name must be at least 2 characters.',
            'name.max' => 'Full name cannot exceed 255 characters.',

            'email.required' => 'Email address is required.',
            'email.email' => 'Please enter a valid email address (missing "@" or invalid domain).',
            'email.max' => 'Email address cannot exceed 255 characters.',

            'message.required' => 'Message details are required.',
            'message.min' => 'Message must be at least 10 characters long.',
            'message.max' => 'Message cannot exceed 2000 characters.',
        ];
    }

    /**
     * @return array{name: string, email: string, message: string}
     */
    public function sanitizedPayload(): array
    {
        $validated = $this->validated();

        return [
            'name' => (string) $validated['name'],
            'email' => (string) $validated['email'],
            'message' => (string) $validated['message'],
        ];
    }

    private function stripControlChars(string $value): string
    {
        return preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value) ?? '';
    }

    private function normalizeSingleLine(string $value, int $maxLength): string
    {
        $clean = preg_replace('/\s+/u', ' ', trim($this->stripControlChars($value))) ?? '';

        return mb_substr($clean, 0, $maxLength);
    }

    private function normalizeMultiline(string $value, int $maxLength): string
    {
        $withoutNulls = str_replace("\0", '', $value);
        $normalizedBreaks = preg_replace("/\r\n?|\r/u", "\n", $withoutNulls) ?? '';
        $collapsedBlankLines = preg_replace("/\n{3,}/u", "\n\n", trim($normalizedBreaks)) ?? '';

        return mb_substr($collapsedBlankLines, 0, $maxLength);
    }
}
