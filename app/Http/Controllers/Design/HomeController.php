<?php

namespace App\Http\Controllers\Design;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Project;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        $projects = Project::with(['category', 'images', 'primaryImage'])
            ->latest('id')
            ->take(6)
            ->get();

        $categories = Category::withCount('projects')->get();

        return Inertia::render('Design/Home', [
            'projects' => $projects,
            'categories' => $categories,
        ]);
    }
}
