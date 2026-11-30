<?php

namespace App\Http\Requests\Dashboard;

use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreProjectRequest extends FormRequest
{
    private const ALLOWED_SKILL_COLORS = [
        'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400',
        'bg-violet-500/15 text-violet-600 dark:text-violet-400',
        'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
        'bg-amber-500/15 text-amber-600 dark:text-amber-400',
        'bg-rose-500/15 text-rose-600 dark:text-rose-400',
        'bg-sky-500/15 text-sky-600 dark:text-sky-400',
        'bg-blue-500/15 text-blue-600 dark:text-blue-400',
        'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400',
        'bg-purple-500/15 text-purple-600 dark:text-purple-400',
        'bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-400',
        'bg-pink-500/15 text-pink-600 dark:text-pink-400',
        'bg-red-500/15 text-red-600 dark:text-red-400',
        'bg-orange-500/15 text-orange-600 dark:text-orange-400',
        'bg-yellow-500/15 text-yellow-600 dark:text-yellow-400',
        'bg-lime-500/15 text-lime-600 dark:text-lime-400',
        'bg-green-500/15 text-green-600 dark:text-green-400',
        'bg-teal-500/15 text-teal-600 dark:text-teal-400',
        'bg-slate-500/15 text-slate-700 dark:text-slate-300',
    ];

    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    protected function prepareForValidation(): void
    {
        $urlFields = ['github', 'codepen', 'live_demo'];
        $cleaned = [];

        foreach ($urlFields as $field) {
            if ($this->has($field) && is_string($this->input($field))) {
                $val = trim($this->input($field));
                $cleaned[$field] = $val === '' ? null : $val;
            }
        }

        if ($this->has('category_id') && $this->input('category_id') === '') {
            $cleaned['category_id'] = null;
        }

        if (! empty($cleaned)) {
            $this->merge($cleaned);
        }
    }

    /**
     * @return array<int, string|Closure>
     */
    private function safeHttpUrlRules(string $label): array
    {
        return [
            'nullable',
            'string',
            'max:2048',
            'url:http,https',
            function (string $attribute, mixed $value, Closure $fail) use ($label): void {
                if ($value === null || $value === '') {
                    return;
                }

                if (! is_string($value)) {
                    $fail("The {$label} must be a valid URL.");

                    return;
                }

                if (preg_match('/[\s<>"\'`\\\\]/', $value)) {
                    $fail("The {$label} contains invalid or unsafe characters.");

                    return;
                }

                $parts = parse_url($value);
                $scheme = strtolower((string) ($parts['scheme'] ?? ''));
                $host = strtolower((string) ($parts['host'] ?? ''));

                if (! in_array($scheme, ['http', 'https'], true) || $host === '') {
                    $fail("Please enter a valid {$label} starting with http:// or https://.");

                    return;
                }

                if (! preg_match('/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i', $host)) {
                    $fail("Please enter a valid {$label} domain (e.g. https://example.com).");
                }
            },
        ];
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:180'],
            'category_id' => ['required', 'integer', Rule::exists('categories', 'id')],
            'description' => ['required', 'string', 'max:2000'],
            'images' => ['required', 'array', 'min:1'],
            'images.*' => ['required', 'file', 'image', 'mimes:jpg,jpeg,png,webp,gif', 'max:4096'],
            'thumbnail_index' => ['nullable', 'integer', 'min:0'],
            'github' => $this->safeHttpUrlRules('GitHub link'),
            'codepen' => $this->safeHttpUrlRules('CodePen link'),
            'live_demo' => $this->safeHttpUrlRules('Live demo link'),
            'skills' => ['nullable', 'array', 'max:40'],
            'skills.*.name' => ['required', 'string', 'max:60'],
            'skills.*.color' => ['required', 'string', Rule::in(self::ALLOWED_SKILL_COLORS)],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'category_id.required' => 'Please select a project category.',
            'category_id.exists' => 'The selected category is invalid.',
            'images.required' => 'Please upload at least one project image.',
            'images.min' => 'Please upload at least one project image.',
            'images.*.image' => 'Each uploaded file must be a valid image.',
            'images.*.mimes' => 'Only JPG, JPEG, PNG, WEBP, and GIF images are allowed.',
            'images.*.max' => 'Each image must not exceed 4MB.',
            'github.url' => 'Please enter a valid GitHub URL starting with http:// or https://.',
            'github.max' => 'The GitHub URL must not exceed 2048 characters.',
            'codepen.url' => 'Please enter a valid CodePen URL starting with http:// or https://.',
            'codepen.max' => 'The CodePen URL must not exceed 2048 characters.',
            'live_demo.url' => 'Please enter a valid Live demo URL starting with http:// or https://.',
            'live_demo.max' => 'The Live demo URL must not exceed 2048 characters.',
        ];
    }
}
