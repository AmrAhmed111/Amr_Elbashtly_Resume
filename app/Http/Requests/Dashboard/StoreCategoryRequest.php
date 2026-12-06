<?php

namespace App\Http\Requests\Dashboard;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreCategoryRequest extends FormRequest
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
        $this->merge([
            'name' => $this->normalizeSingleLine((string) $this->input('name', ''), 100),
            'icon' => $this->normalizeSingleLine((string) $this->input('icon', ''), 100),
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
            'name' => [
                'required',
                'string',
                'min:2',
                'max:100',
                Rule::unique('categories', 'name'),
            ],
            'icon' => [
                'nullable',
                'string',
                'max:100',
                'regex:/^[a-zA-Z0-9\s_-]+$/',
            ],
        ];
    }

    /**
     * @return array{name: string, icon: ?string}
     */
    public function sanitizedPayload(): array
    {
        $validated = $this->validated();
        $icon = isset($validated['icon']) && trim((string) $validated['icon']) !== ''
            ? trim((string) $validated['icon'])
            : null;

        return [
            'name' => (string) $validated['name'],
            'icon' => $icon,
        ];
    }

    private function normalizeSingleLine(string $value, int $maxLength): string
    {
        $withoutControlChars = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value) ?? '';
        $collapsedSpaces = preg_replace('/\s+/u', ' ', trim($withoutControlChars)) ?? '';

        return mb_substr($collapsedSpaces, 0, $maxLength);
    }
}
