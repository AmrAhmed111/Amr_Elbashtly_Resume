<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Http\Requests\Dashboard\StoreCategoryRequest;
use App\Http\Requests\Dashboard\UpdateCategoryRequest;
use App\Models\Category;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function index(Request $request): Response
    {
        $perPage = in_array((int) $request->input('per_page', 10), [10, 25, 50], true)
            ? (int) $request->input('per_page', 10)
            : 10;

        $search = $this->normalizeSearch((string) $request->input('search', ''));

        $categories = Category::query()
            ->select(['id', 'name', 'slug', 'icon', 'created_at', 'updated_at'])
            ->withCount('projects')
            ->when($search !== '', function ($query) use ($search) {
                $escaped = $this->escapeLike($search);
                $query->where('name', 'like', '%'.$escaped.'%');
            })
            ->latest('id')
            ->paginate($perPage)
            ->withQueryString();

        return Inertia::render('Dashboard/Categories/Index', [
            'categories' => $categories,
            'filters' => [
                'search' => $search,
                'per_page' => $perPage,
            ],
        ]);
    }

    public function projects(Request $request, Category $category): Response
    {
        $perPage = in_array((int) $request->input('per_page', 10), [10, 25, 50], true)
            ? (int) $request->input('per_page', 10)
            : 10;

        $search = $this->normalizeSearch((string) $request->input('search', ''));

        $category->loadCount('projects');

        $projects = $category->projects()
            ->select([
                'id',
                'category_id',
                'title',
                'description',
                'github',
                'codepen',
                'live_demo',
                'skills',
                'created_at',
            ])
            ->when($search !== '', function ($query) use ($search) {
                $escaped = $this->escapeLike($search);
                $query->where(function ($subQuery) use ($escaped) {
                    $subQuery
                        ->where('title', 'like', '%'.$escaped.'%')
                        ->orWhere('description', 'like', '%'.$escaped.'%');
                });
            })
            ->latest('id')
            ->paginate($perPage)
            ->withQueryString();

        return Inertia::render('Dashboard/Categories/Projects', [
            'category' => $category->only(['id', 'name', 'slug', 'icon', 'projects_count']),
            'projects' => $projects,
            'filters' => [
                'search' => $search,
                'per_page' => $perPage,
            ],
        ]);
    }

    public function store(StoreCategoryRequest $request): RedirectResponse
    {
        $payload = $request->sanitizedPayload();

        DB::transaction(function () use ($payload) {
            $slug = $this->generateUniqueSlug($payload['name']);

            Category::create([
                'name' => $payload['name'],
                'slug' => $slug,
                'icon' => $payload['icon'],
            ]);
        });

        flash()
            ->use('theme.amber')
            ->success('Category created successfully.');

        return redirect()->route('categories.index');
    }

    public function update(UpdateCategoryRequest $request, Category $category): RedirectResponse
    {
        $payload = $request->sanitizedPayload();

        DB::transaction(function () use ($category, $payload) {
            $slug = $this->generateUniqueSlug($payload['name'], (int) $category->id);

            $category->update([
                'name' => $payload['name'],
                'slug' => $slug,
                'icon' => $payload['icon'],
            ]);
        });

        flash()
            ->use('theme.amber')
            ->success('Category updated successfully.');

        return redirect()->route('categories.index');
    }

    public function destroy(Category $category): RedirectResponse
    {
        $deleted = DB::transaction(function () use ($category) {
            $locked = Category::query()
                ->whereKey($category->id)
                ->withCount('projects')
                ->lockForUpdate()
                ->first();

            if (! $locked || (int) $locked->projects_count > 0) {
                return false;
            }

            return (bool) $locked->delete();
        });

        if (! $deleted) {
            flash()
                ->use('theme.amber')
                ->warning('Cannot delete a category that is assigned to existing projects.');

            return redirect()->route('categories.index');
        }

        flash()
            ->use('theme.amber')
            ->success('Category deleted successfully.');

        return redirect()->route('categories.index');
    }

    public function bulkDestroy(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'ids' => ['required', 'array', 'min:1', 'max:100'],
            'ids.*' => ['integer', 'distinct', 'exists:categories,id'],
        ]);

        $ids = array_values(array_unique(array_map('intval', $validated['ids'])));

        $result = DB::transaction(function () use ($ids) {
            $categories = Category::query()
                ->select(['id', 'name'])
                ->whereIn('id', $ids)
                ->withCount('projects')
                ->lockForUpdate()
                ->get();

            if ($categories->isEmpty()) {
                return ['status' => 'empty', 'count' => 0];
            }

            if ($categories->contains(fn (Category $cat) => (int) $cat->projects_count > 0)) {
                return ['status' => 'in_use', 'count' => 0];
            }

            $deletedCount = Category::query()
                ->whereIn('id', $categories->pluck('id')->all())
                ->delete();

            return ['status' => 'deleted', 'count' => $deletedCount];
        });

        if ($result['status'] === 'empty') {
            flash()
                ->use('theme.amber')
                ->warning('No matching categories found to delete.');

            return redirect()->back();
        }

        if ($result['status'] === 'in_use') {
            flash()
                ->use('theme.amber')
                ->warning('One or more selected categories are assigned to projects and cannot be deleted.');

            return redirect()->route('categories.index');
        }

        flash()
            ->use('theme.amber')
            ->success("{$result['count']} category(ies) deleted successfully.");

        return redirect()->route('categories.index');
    }

    private function generateUniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $baseSlug = Str::slug($name, '_');

        if ($baseSlug === '') {
            $baseSlug = 'category';
        }

        $slug = $baseSlug;
        $counter = 2;

        while (
            Category::query()
                ->where('slug', $slug)
                ->when($ignoreId !== null, fn ($query) => $query->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = "{$baseSlug}_{$counter}";
            $counter++;
        }

        return $slug;
    }

    private function normalizeSearch(string $value): string
    {
        $withoutControlChars = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value) ?? '';
        $collapsedSpaces = preg_replace('/\s+/u', ' ', trim($withoutControlChars)) ?? '';

        return mb_substr($collapsedSpaces, 0, 100);
    }

    private function escapeLike(string $value): string
    {
        return str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], $value);
    }
}
