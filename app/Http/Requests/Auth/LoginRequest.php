<?php

namespace App\Http\Requests\Auth;

use Illuminate\Auth\Events\Lockout;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class LoginRequest extends FormRequest
{
    private const GENERIC_ERROR_MESSAGE = 'Invalid credentials or too many attempts. Please check your details and try again.';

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
            'email' => Str::lower(trim((string) $this->input('email'))),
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
            'email' => ['required', 'string', 'email:rfc', 'max:255'],
            'password' => ['required', 'string', 'min:6', 'max:255'],
            'remember' => ['nullable', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'email.required' => self::GENERIC_ERROR_MESSAGE,
            'email.string' => self::GENERIC_ERROR_MESSAGE,
            'email.email' => self::GENERIC_ERROR_MESSAGE,
            'email.max' => self::GENERIC_ERROR_MESSAGE,
            'password.required' => self::GENERIC_ERROR_MESSAGE,
            'password.string' => self::GENERIC_ERROR_MESSAGE,
            'password.min' => self::GENERIC_ERROR_MESSAGE,
            'password.max' => self::GENERIC_ERROR_MESSAGE,
        ];
    }

    public function authenticate(): void
    {
        $this->ensureIsNotRateLimited();

        $credentials = [
            'email' => $this->string('email')->value(),
            'password' => $this->string('password')->value(),
        ];

        $remember = $this->boolean('remember');

        if (! Auth::attempt($credentials, $remember)) {
            RateLimiter::hit($this->throttleKey(), 60);

            throw ValidationException::withMessages([
                'email' => self::GENERIC_ERROR_MESSAGE,
            ]);
        }

        RateLimiter::clear($this->throttleKey());
    }

    public function ensureIsNotRateLimited(): void
    {
        $maxAttempts = 5;

        if (! RateLimiter::tooManyAttempts($this->throttleKey(), $maxAttempts)) {
            return;
        }

        event(new Lockout($this));

        throw ValidationException::withMessages([
            'email' => self::GENERIC_ERROR_MESSAGE,
        ]);
    }

    public function throttleKey(): string
    {
        return Str::transliterate(
            Str::lower($this->string('email')->value()) . '|' . $this->ip()
        );
    }
}
