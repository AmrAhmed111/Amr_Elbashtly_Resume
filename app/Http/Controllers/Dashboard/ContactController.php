<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    private const ALLOWED_PER_PAGE = [10, 25, 50];

    private const ALLOWED_STATUSES = ['all', 'unread', 'read'];

    public function index(Request $request): Response
    {
        $perPage = $this->resolvePerPage($request);
        $status = $this->resolveStatus($request);
        $search = $this->normalizeSearch((string) $request->input('search', ''));

        $unreadCount = Contact::query()
            ->whereNull('read_at')
            ->count();

        $messages = Contact::query()
            ->select([
                'id',
                'name',
                'email',
                'message',
                'read_at',
                'created_at',
                'updated_at',
            ])
            ->when($status === 'unread', function ($query) {
                $query->whereNull('read_at');
            })
            ->when($status === 'read', function ($query) {
                $query->whereNotNull('read_at');
            })
            ->when($search !== '', function ($query) use ($search) {
                $escaped = $this->escapeLike($search);
                $query->where(function ($subQuery) use ($escaped) {
                    $subQuery
                        ->where('name', 'like', '%'.$escaped.'%')
                        ->orWhere('email', 'like', '%'.$escaped.'%')
                        ->orWhere('message', 'like', '%'.$escaped.'%');
                });
            })
            ->latest('id')
            ->paginate($perPage)
            ->withQueryString();

        return Inertia::render('Dashboard/Messages/Index', [
            'contactMessages' => $messages,
            'unreadCount' => $unreadCount,
            'filters' => [
                'search' => $search,
                'status' => $status,
                'per_page' => $perPage,
            ],
        ]);
    }

    public function markAsRead(Contact $message): RedirectResponse
    {
        DB::transaction(function () use ($message) {
            $locked = Contact::query()
                ->whereKey($message->id)
                ->lockForUpdate()
                ->first();

            if (! $locked) {
                return;
            }

            if ($locked->read_at === null) {
                $locked->update([
                    'read_at' => now(),
                ]);
            }
        });

        flash()
            ->use('theme.amber')
            ->success('Message marked as read.');

        return redirect()->route('messages.index');
    }

    public function bulkMarkAsRead(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'ids' => ['required', 'array', 'min:1', 'max:100'],
            'ids.*' => ['integer', 'distinct', 'exists:contacts,id'],
        ]);

        $ids = array_values(array_unique(array_map('intval', $validated['ids'])));

        $updatedCount = DB::transaction(function () use ($ids) {
            return Contact::query()
                ->whereIn('id', $ids)
                ->whereNull('read_at')
                ->lockForUpdate()
                ->update([
                    'read_at' => now(),
                ]);
        });

        flash()
            ->use('theme.amber')
            ->success("{$updatedCount} message(s) marked as read.");

        return redirect()->route('messages.index');
    }

    public function destroy(Contact $message): RedirectResponse
    {
        $deleted = DB::transaction(function () use ($message) {
            $locked = Contact::query()
                ->whereKey($message->id)
                ->lockForUpdate()
                ->first();

            if (! $locked) {
                return false;
            }

            return (bool) $locked->delete();
        });

        if (! $deleted) {
            flash()
                ->use('theme.amber')
                ->warning('Message not found.');

            return redirect()->route('messages.index');
        }

        flash()
            ->use('theme.amber')
            ->success('Message deleted successfully.');

        return redirect()->route('messages.index');
    }

    public function bulkDestroy(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'ids' => ['required', 'array', 'min:1', 'max:100'],
            'ids.*' => ['integer', 'distinct', 'exists:contacts,id'],
        ]);

        $ids = array_values(array_unique(array_map('intval', $validated['ids'])));

        $deletedCount = DB::transaction(function () use ($ids) {
            $existingIds = Contact::query()
                ->whereIn('id', $ids)
                ->lockForUpdate()
                ->pluck('id')
                ->all();

            if (empty($existingIds)) {
                return 0;
            }

            return Contact::query()
                ->whereIn('id', $existingIds)
                ->delete();
        });

        flash()
            ->use('theme.amber')
            ->success("{$deletedCount} message(s) deleted successfully.");

        return redirect()->route('messages.index');
    }

    private function resolvePerPage(Request $request): int
    {
        $value = (int) $request->input('per_page', 10);

        return in_array($value, self::ALLOWED_PER_PAGE, true) ? $value : 10;
    }

    private function resolveStatus(Request $request): string
    {
        $value = (string) $request->input('status', 'all');

        return in_array($value, self::ALLOWED_STATUSES, true) ? $value : 'all';
    }

    private function normalizeSearch(string $value): string
    {
        $withoutControlChars = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value) ?? '';
        $collapsedSpaces = preg_replace('/\s+/u', ' ', trim($withoutControlChars)) ?? '';

        return mb_substr($collapsedSpaces, 0, 255);
    }

    private function escapeLike(string $value): string
    {
        return str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], $value);
    }
}
