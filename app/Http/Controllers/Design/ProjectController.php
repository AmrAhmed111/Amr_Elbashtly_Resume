<?php

namespace App\Http\Controllers\Design;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Project;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function index(Request $request): Response|RedirectResponse
    {
        if (Project::count() === 0) {
            return redirect()->route('home');
        }

        $categories = Category::withCount('projects')->get();

        $query = Project::with([
            'category',
            'primaryImage',
            'images' => function ($q) {
                $q->orderByDesc('is_primary')->orderBy('id');
            },
        ]);

        if ($request->filled('category') && $request->category !== 'all') {
            $query->whereHas('category', function ($q) use ($request) {
                $q->where('slug', $request->category);
            });
        }

        $projects = $query->latest('id')->paginate(6)->withQueryString();

        return Inertia::render('Design/Projects', [
            'projects' => $projects,
            'categories' => $categories,
            'selectedCategory' => $request->category ?? 'all',
        ]);
    }
}
