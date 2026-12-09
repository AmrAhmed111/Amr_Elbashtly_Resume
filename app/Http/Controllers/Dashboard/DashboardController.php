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
        $unreadMessagesCount = Contact::query()->whereNull('read_at')->count();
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
                'id' => 'unread_messages',
                'title' => 'Unread Messages',
                'value' => number_format($unreadMessagesCount),
                'subtitle' => $unreadMessagesCount > 0 ? 'Needs your attention' : 'All caught up',
                'subtitleColor' => $unreadMessagesCount > 0
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-emerald-600 dark:text-emerald-400',
                'icon' => 'fas fa-envelope',
                'iconBox' => 'text-amber-500 bg-amber-500/10',
                'href' => '/messages?status=unread',
                'highlight' => $unreadMessagesCount > 0,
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
