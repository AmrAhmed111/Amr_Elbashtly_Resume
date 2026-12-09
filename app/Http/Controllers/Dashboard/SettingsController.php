<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Http\Requests\Dashboard\UpdatePasswordSettingsRequest;
use App\Http\Requests\Dashboard\UpdateProfileSettingsRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Inertia\Response;

class SettingsController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();

        return Inertia::render('Dashboard/Settings/Index', [
            'profile' => [
                'name' => $user->name,
                'email' => $user->email,
            ],
        ]);
    }

    public function updateProfile(UpdateProfileSettingsRequest $request): RedirectResponse
    {
        $user = $request->user();
        $validated = $request->validated();

        $user->fill([
            'name' => $validated['name'],
            'email' => $validated['email'],
        ]);

        if ($user->isDirty('email')) {
            $user->email_verified_at = null;
        }

        $user->save();

        flash()
            ->use('theme.amber')
            ->success('Account details updated successfully.');

        return redirect()->back();
    }

    public function updatePassword(UpdatePasswordSettingsRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $request->user()->update([
            'password' => Hash::make($validated['password']),
        ]);

        flash()
            ->use('theme.amber')
            ->success('Password updated successfully.');

        return redirect()->back();
    }
}
