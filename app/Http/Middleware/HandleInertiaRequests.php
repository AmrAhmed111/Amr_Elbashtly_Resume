<?php

namespace App\Http\Middleware;

use App\Models\Contact;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'messages' => flash()->render('array'),
            'name' => config('app.name'),
            'auth' => [
                'user' => $request->user() ? [
                    'id' => $request->user()->id,
                    'name' => $request->user()->name,
                    'email' => $request->user()->email,
                ] : null,
            ],
            'unreadMessagesCount' => fn () => $request->user()
                ? Contact::query()->whereNull('read_at')->count()
                : 0,
            'recentMessages' => fn () => $request->user()
                ? Contact::query()
                    ->select(['id', 'name', 'email', 'message', 'read_at', 'created_at'])
                    ->whereNull('read_at')
                    ->latest('id')
                    ->take(5)
                    ->get()
                : [],
        ];
    }
}
