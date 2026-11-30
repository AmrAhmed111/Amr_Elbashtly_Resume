<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Http\Requests\Dashboard\StoreProjectRequest;
use App\Http\Requests\Dashboard\UpdateProjectRequest;
use App\Models\Category;
use App\Models\Project;
use App\Models\ProjectImage;
use App\Services\NativeWebpConverter;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ManageProjectController extends Controller
{
    public function index(Request $request): Response
    {
        $perPage = in_array((int) $request->input('per_page', 10), [10, 25, 50], true)
            ? (int) $request->input('per_page', 10)
            : 10;

        $search = trim((string) $request->input('search', ''));
        $categoryId = $request->input('category_id');

        $paginator = Project::query()
            ->with([
                'category:id,name',
                'images:id,project_id,image_path,is_primary',
            ])
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($sub) use ($search) {
                    $sub->where('title', 'like', '%'.$search.'%')
                        ->orWhere('description', 'like', '%'.$search.'%');
                });
            })
            ->when($categoryId !== null && $categoryId !== '', function ($query) use ($categoryId) {
                $query->where('category_id', (int) $categoryId);
            })
            ->latest('id')
            ->paginate($perPage)
            ->withQueryString();

        $paginator->getCollection()->transform(function (Project $project) {
            /** @var ProjectImage|null $primary */
            $primary = $project->images->firstWhere('is_primary', true) ?? $project->images->first();
            $project->setAttribute('thumbnail', $primary->image_path ?? null);

            return $project;
        });

        $categories = Category::query()
            ->select('id', 'name')
            ->orderBy('name')
            ->get();

        return Inertia::render('Dashboard/Projects/Index', [
            'projects' => $paginator,
            'categories' => $categories,
            'filters' => [
                'search' => $search,
                'category_id' => $categoryId ?: '',
                'per_page' => $perPage,
            ],
        ]);
    }

    public function store(StoreProjectRequest $request, NativeWebpConverter $converter): RedirectResponse
    {
        $validated = $request->validated();
        $uploadedFiles = $request->file('images', []);
        $thumbIndex = (int) ($validated['thumbnail_index'] ?? 0);

        if (! array_key_exists($thumbIndex, $uploadedFiles)) {
            $thumbIndex = 0;
        }

        $storedRelativePaths = [];

        try {
            DB::transaction(function () use (
                $validated,
                $uploadedFiles,
                $thumbIndex,
                $converter,
                &$storedRelativePaths
            ) {
                $project = Project::create([
                    'title' => $validated['title'],
                    'category_id' => $validated['category_id'],
                    'description' => $validated['description'],
                    'github' => $validated['github'] ?? null,
                    'codepen' => $validated['codepen'] ?? null,
                    'live_demo' => $validated['live_demo'] ?? null,
                    'skills' => $validated['skills'] ?? [],
                ]);

                foreach ($uploadedFiles as $index => $file) {
                    $webPath = $converter->storeAsWebp(
                        file: $file,
                        directory: 'projects',
                        maxWidth: 1600,
                        quality: 82
                    );

                    $relativeDiskPath = ltrim(str_replace('/storage/', '', $webPath), '/');
                    $storedRelativePaths[] = $relativeDiskPath;

                    $project->images()->create([
                        'image_path' => $webPath,
                        'is_primary' => $index === $thumbIndex,
                    ]);
                }
            });
        } catch (\Throwable $e) {
            if (! empty($storedRelativePaths)) {
                Storage::disk('public')->delete($storedRelativePaths);
            }

            throw $e;
        }

        flash()
            ->use('theme.amber')
            ->success('Project created successfully.');

        return redirect()->route('manage_projects.index');
    }

    public function update(UpdateProjectRequest $request, Project $project, NativeWebpConverter $converter): RedirectResponse
    {
        $project->load('images');
        $validated = $request->validated();
        $uploadedFiles = $request->file('images', []);

        $storedRelativePaths = [];
        $pathsToDeleteAfterCommit = [];

        try {
            DB::transaction(function () use (
                $project,
                $validated,
                $uploadedFiles,
                $converter,
                &$storedRelativePaths,
                &$pathsToDeleteAfterCommit
            ) {
                $project->update([
                    'title' => $validated['title'],
                    'category_id' => $validated['category_id'],
                    'description' => $validated['description'],
                    'github' => $validated['github'] ?? null,
                    'codepen' => $validated['codepen'] ?? null,
                    'live_demo' => $validated['live_demo'] ?? null,
                    'skills' => $validated['skills'] ?? [],
                ]);

                /** @var list<int|string> $rawRemoveIds */
                $rawRemoveIds = is_array($validated['remove_image_ids'] ?? null)
                    ? $validated['remove_image_ids']
                    : [];

                /** @var Collection<int, int> $removeIds */
                $removeIds = collect($rawRemoveIds)
                    ->map(fn ($id): int => (int) $id)
                    ->unique()
                    ->values();

                if ($removeIds->isNotEmpty()) {
                    $imagesToRemove = $project->images->whereIn('id', $removeIds);

                    foreach ($imagesToRemove as $img) {
                        /** @var ProjectImage $img */
                        $clean = ltrim(str_replace(['\\', '/storage/'], ['/', ''], trim((string) $img->image_path)), '/');
                        if ($clean !== '' && ! str_contains($clean, '..') && ! Str::startsWith($clean, ['http://', 'https://'])) {
                            $pathsToDeleteAfterCommit[] = $clean;
                        }
                    }

                    $project->images()->whereIn('id', $imagesToRemove->pluck('id'))->delete();
                }

                $createdImages = [];
                foreach ($uploadedFiles as $index => $file) {
                    $webPath = $converter->storeAsWebp(
                        file: $file,
                        directory: 'projects',
                        maxWidth: 1600,
                        quality: 82
                    );

                    $relativeDiskPath = ltrim(str_replace('/storage/', '', $webPath), '/');
                    $storedRelativePaths[] = $relativeDiskPath;

                    $createdImages[$index] = $project->images()->create([
                        'image_path' => $webPath,
                        'is_primary' => false,
                    ]);
                }

                $project->load('images');
                $remainingImages = $project->images;

                if ($remainingImages->isNotEmpty()) {
                    $project->images()->update(['is_primary' => false]);

                    $primaryImageId = isset($validated['primary_image_id']) ? (int) $validated['primary_image_id'] : null;
                    $newThumbIndex = isset($validated['new_thumbnail_index']) ? (int) $validated['new_thumbnail_index'] : null;

                    if ($primaryImageId && $remainingImages->contains('id', $primaryImageId)) {
                        $project->images()->where('id', $primaryImageId)->update(['is_primary' => true]);
                    } elseif ($newThumbIndex !== null && isset($createdImages[$newThumbIndex])) {
                        $createdImages[$newThumbIndex]->update(['is_primary' => true]);
                    } else {
                        /** @var ProjectImage|null $existingPrimary */
                        $existingPrimary = $remainingImages->firstWhere('is_primary', true) ?? $remainingImages->first();
                        if ($existingPrimary !== null) {
                            $existingPrimary->update(['is_primary' => true]);
                        }
                    }
                }
            });
        } catch (\Throwable $e) {
            if (! empty($storedRelativePaths)) {
                Storage::disk('public')->delete($storedRelativePaths);
            }

            throw $e;
        }

        if (! empty($pathsToDeleteAfterCommit)) {
            Storage::disk('public')->delete(array_values(array_unique($pathsToDeleteAfterCommit)));
        }

        flash()
            ->use('theme.amber')
            ->success('Project updated successfully.');

        return redirect()->route('manage_projects.index');
    }

    /**
     * @param  Collection<int, Project>  $projects
     * @return array<int, string>
     */
    private function collectProjectImagePaths(Collection $projects): array
    {
        /** @var Collection<int, mixed> $rawPaths */
        $rawPaths = $projects->flatMap(function (Project $project): array {
            $paths = [];

            foreach ($project->images as $image) {
                $paths[] = $image->image_path;
            }

            $thumbnail = $project->getAttribute('thumbnail');
            if ($thumbnail !== null) {
                $paths[] = $thumbnail;
            }

            return $paths;
        });

        return $rawPaths
            ->filter(fn ($path): bool => is_string($path) && trim($path) !== '')
            ->map(fn ($path): string => trim((string) $path))
            ->reject(fn (string $path): bool => Str::startsWith($path, ['http://', 'https://']))
            ->map(function (string $path): ?string {
                $clean = ltrim(str_replace(['\\', '/storage/'], ['/', ''], $path), '/');

                if ($clean === '' || str_contains($clean, '..')) {
                    return null;
                }

                return $clean;
            })
            ->filter(fn (?string $path): bool => $path !== null)
            ->values()
            ->unique()
            ->all();
    }

    public function destroy(Project $project): RedirectResponse
    {
        $project->load('images');
        $pathsToDelete = $this->collectProjectImagePaths(collect([$project]));

        $project->delete();

        if (! empty($pathsToDelete)) {
            Storage::disk('public')->delete($pathsToDelete);
        }

        flash()
            ->use('theme.amber')
            ->success('Project deleted successfully.');

        return redirect()->route('manage_projects.index');
    }

    public function bulkDestroy(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'ids' => ['required', 'array', 'min:1'],
            'ids.*' => ['integer', 'distinct', 'exists:projects,id'],
        ]);

        $projects = Project::with('images')
            ->whereIn('id', $validated['ids'])
            ->get();

        if ($projects->isEmpty()) {
            flash()->warning('No matching projects found to delete.');

            return redirect()->back();
        }

        $pathsToDelete = $this->collectProjectImagePaths($projects);
        $deletedCount = $projects->count();

        Project::whereIn('id', $projects->pluck('id'))->delete();

        if (! empty($pathsToDelete)) {
            Storage::disk('public')->delete($pathsToDelete);
        }

        flash()
            ->use('theme.amber')
            ->success("{$deletedCount} project(s) deleted successfully.");

        return redirect()->route('manage_projects.index');
    }
}
