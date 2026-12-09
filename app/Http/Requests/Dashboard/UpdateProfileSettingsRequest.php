<?php

namespace App\Http\Requests\Dashboard;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateProfileSettingsRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    protected function prepareForValidation(): void
    {
        $rawName = $this->input('name');
        $rawEmail = $this->input('email');

        $cleanName = is_string($rawName)
            ? preg_replace('/\s+/u', ' ', trim(preg_replace('/[\x00-\x1F\x7F]+/u', '', $rawName) ?? '')) ?? ''
            : $rawName;

        $cleanEmail = is_string($rawEmail)
            ? mb_strtolower(trim(preg_replace('/[\x00-\x1F\x7F]+/u', '', $rawEmail) ?? ''))
            : $rawEmail;

        $this->merge([
            'name' => $cleanName,
            'email' => $cleanEmail,
        ]);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $userId = $this->user()?->id;

        return [
            'name' => [
                'required',
                'string',
                'min:2',
                'max:120',
                'not_regex:/[\r\n]/',
            ],
            'email' => [
                'required',
                'string',
                'lowercase',
                'email:rfc',
                'max:255',
                'not_regex:/[\r\n]/',
                Rule::unique('users', 'email')->ignore($userId),
            ],
        ];
    }

    /**
     * Custom validation messages.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Please enter your full name.',
            'name.string' => 'The name must be a valid text string.',
            'name.min' => 'The name must be at least 2 characters.',
            'name.max' => 'The name must not exceed 120 characters.',
            'name.not_regex' => 'The name must not contain line breaks.',

            'email.required' => 'Please enter your email address.',
            'email.string' => 'The email address must be a valid text string.',
            'email.lowercase' => 'The email address must be in lowercase.',
            'email.email' => 'Please enter a valid email address (missing "@" or invalid domain).',
            'email.max' => 'The email address must not exceed 255 characters.',
            'email.not_regex' => 'The email address must not contain line breaks.',
            'email.unique' => 'This email address is already in use.',
        ];
    }
}
