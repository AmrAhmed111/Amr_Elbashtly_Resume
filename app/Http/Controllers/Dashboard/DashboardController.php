<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Contact;
use App\Models\Project;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $projectsCount = Project::query()->count();
        $categoriesCount = Category::query()->count();
        $recentWeekMessagesCount = Contact::query()
            ->where('created_at', '>=', now()->subDays(7))
            ->count();
        $totalMessagesCount = Contact::query()->count();

        $recentMessages = Contact::query()
            ->select(['id', 'name', 'email', 'message', 'read_at', 'created_at'])
            ->latest('id')
            ->limit(5)
            ->get();

        $stats = [
            [
                'id' => 'projects',
                'title' => 'Total Projects',
                'value' => number_format($projectsCount),
                'subtitle' => 'Published & managed works',
                'subtitleColor' => 'text-emerald-600 dark:text-emerald-400',
                'icon' => 'fas fa-folder-open',
                'iconBox' => 'text-dodger-500 bg-dodger-500/10',
                'href' => '/manage_projects',
                'highlight' => false,
            ],
            [
                'id' => 'categories',
                'title' => 'Categories',
                'value' => number_format($categoriesCount),
                'subtitle' => 'Project classifications',
                'subtitleColor' => 'text-violet-600 dark:text-violet-400',
                'icon' => 'fas fa-tags',
                'iconBox' => 'text-violet-500 bg-violet-500/10',
                'href' => '/categories',
                'highlight' => false,
            ],
            [
                'id' => 'last_7_days_messages',
                'title' => 'Last 7 Days',
                'value' => number_format($recentWeekMessagesCount),
                'subtitle' => $recentWeekMessagesCount > 0
                    ? 'New inquiries this week'
                    : 'No inquiries this week',
                'subtitleColor' => $recentWeekMessagesCount > 0
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-slate-500 dark:text-slate-400',
                'icon' => 'fas fa-calendar-week',
                'iconBox' => 'text-amber-500 bg-amber-500/10',
                'href' => '/messages',
                'highlight' => false,
            ],
            [
                'id' => 'total_messages',
                'title' => 'Total Messages',
                'value' => number_format($totalMessagesCount),
                'subtitle' => 'Portfolio inquiries',
                'subtitleColor' => 'text-slate-500 dark:text-slate-400',
                'icon' => 'fas fa-inbox',
                'iconBox' => 'text-emerald-500 bg-emerald-500/10',
                'href' => '/messages',
                'highlight' => false,
            ],
        ];

        return Inertia::render('Dashboard/Admin', [
            'stats' => $stats,
            'recentMessages' => $recentMessages,
        ]);
    }
}
