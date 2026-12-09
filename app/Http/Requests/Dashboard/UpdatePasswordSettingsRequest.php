<?php

namespace App\Http\Requests\Dashboard;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Password;

class UpdatePasswordSettingsRequest extends FormRequest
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
        $rawCurrent = $this->input('current_password');
        $rawPassword = $this->input('password');
        $rawConfirmation = $this->input('password_confirmation');

        $this->merge([
            'current_password' => is_string($rawCurrent)
                ? preg_replace('/[\x00-\x1F\x7F]+/u', '', $rawCurrent)
                : $rawCurrent,
            'password' => is_string($rawPassword)
                ? preg_replace('/[\x00-\x1F\x7F]+/u', '', $rawPassword)
                : $rawPassword,
            'password_confirmation' => is_string($rawConfirmation)
                ? preg_replace('/[\x00-\x1F\x7F]+/u', '', $rawConfirmation)
                : $rawConfirmation,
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
            'current_password' => [
                'required',
                'string',
                'current_password',
            ],
            'password' => [
                'required',
                'string',
                'different:current_password',
                'confirmed',
                Password::defaults(),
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
            'current_password.required' => 'Please enter your current password.',
            'current_password.string' => 'The current password must be a valid text string.',
            'current_password.current_password' => 'The current password is incorrect.',

            'password.required' => 'Please enter a new password.',
            'password.string' => 'The new password must be a valid text string.',
            'password.different' => 'The new password must be different from your current password.',
            'password.confirmed' => 'The new password confirmation does not match.',
            'password.min' => 'The new password does not meet the minimum length requirement.',
            'password.mixed' => 'The new password must include both uppercase and lowercase letters.',
            'password.letters' => 'The new password must include at least one letter.',
            'password.numbers' => 'The new password must include at least one number.',
            'password.symbols' => 'The new password must include at least one symbol.',
            'password.uncompromised' => 'The chosen password has appeared in a data leak. Please choose another one.',
        ];
    }
}
