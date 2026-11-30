<?php

namespace App\Http\Controllers\Design;

use App\Http\Controllers\Controller;
use App\Http\Requests\Design\StoreContactRequest;
use App\Models\Contact;
use Illuminate\Http\RedirectResponse;

class ContactController extends Controller
{
    public function store(StoreContactRequest $request): RedirectResponse
    {
        // Save validated data safely
        Contact::create($request->validated());

        // Flash success message in English
        flash()
            ->use('theme.amber')
            ->success('Your message has been sent successfully! I will get back to you within 24 hours.');

        return redirect()->route('home');
    }
}
