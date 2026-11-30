<?php

namespace App\Http\Requests\Dashboard;

use App\Models\Project;
use App\Models\ProjectImage;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class UpdateProjectRequest extends FormRequest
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

        $skills = $this->input('skills');
        if (is_string($skills)) {
            $decoded = json_decode($skills, true);
            $cleaned['skills'] = is_array($decoded) ? $decoded : [];
        }

        if (is_string($this->title)) {
            $cleaned['title'] = trim($this->title);
        }

        if (is_string($this->description)) {
            $cleaned['description'] = trim($this->description);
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
        $project = $this->route('project');
        $projectId = $project instanceof Project
            ? $project->id
            : (is_object($project) && property_exists($project, 'id') ? $project->id : $project);

        $ownedImageRule = Rule::exists('project_images', 'id');
        if ($projectId) {
            $ownedImageRule = $ownedImageRule->where('project_id', $projectId);
        }

        return [
            'title' => ['required', 'string', 'max:255'],
            'category_id' => ['required', 'integer', Rule::exists('categories', 'id')],
            'description' => ['required', 'string', 'max:5000'],
            'github' => $this->safeHttpUrlRules('GitHub link'),
            'codepen' => $this->safeHttpUrlRules('CodePen link'),
            'live_demo' => $this->safeHttpUrlRules('Live demo link'),
            'skills' => ['nullable', 'array', 'max:40'],
            'skills.*.name' => ['required_with:skills', 'string', 'max:60'],
            'skills.*.color' => ['nullable', 'string', Rule::in(self::ALLOWED_SKILL_COLORS)],
            'images' => ['nullable', 'array'],
            'images.*' => ['required', 'file', 'image', 'mimes:jpg,jpeg,png,webp,gif', 'max:4096'],
            'remove_image_ids' => ['nullable', 'array'],
            'remove_image_ids.*' => ['integer', $ownedImageRule],
            'primary_image_id' => ['nullable', 'integer', $ownedImageRule],
            'new_thumbnail_index' => ['nullable', 'integer', 'min:0'],
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            $project = $this->route('project');
            $routeProjectId = $project instanceof Project
                ? $project->id
                : (is_object($project) && property_exists($project, 'id') ? $project->id : $project);
            $projectId = $routeProjectId ?? $this->input('project_id');

            $existingCount = 0;
            if ($projectId) {
                $removedIds = array_map('intval', (array) $this->input('remove_image_ids', []));
                $existingCount = ProjectImage::where('project_id', $projectId)
                    ->when(! empty($removedIds), fn ($q) => $q->whereNotIn('id', $removedIds))
                    ->count();
            }

            $newImagesCount = is_array($this->file('images')) ? count($this->file('images')) : 0;

            if (($existingCount + $newImagesCount) < 1) {
                $validator->errors()->add('images', 'Please keep or upload at least one project image.');
            }
        });
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'category_id.required' => 'Please select a project category.',
            'category_id.exists' => 'The selected category is invalid.',
            'images.*.required' => 'Each uploaded file is required.',
            'images.*.file' => 'Each uploaded item must be a valid file.',
            'images.*.image' => 'Each uploaded file must be a valid image.',
            'images.*.mimes' => 'Only JPG, JPEG, PNG, WEBP, and GIF images are allowed.',
            'images.*.max' => 'Each image must not exceed 4MB.',
            'remove_image_ids.*.exists' => 'One of the selected images to remove does not belong to this project.',
            'primary_image_id.exists' => 'The selected thumbnail image does not belong to this project.',
            'github.url' => 'Please enter a valid GitHub URL starting with http:// or https://.',
            'github.max' => 'The GitHub URL must not exceed 2048 characters.',
            'codepen.url' => 'Please enter a valid CodePen URL starting with http:// or https://.',
            'codepen.max' => 'The CodePen URL must not exceed 2048 characters.',
            'live_demo.url' => 'Please enter a valid Live demo URL starting with http:// or https://.',
            'live_demo.max' => 'The Live demo URL must not exceed 2048 characters.',
        ];
    }
}
