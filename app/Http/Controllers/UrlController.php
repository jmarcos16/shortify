<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreUrlRequest;
use App\Models\Url;
use Inertia\Inertia;

class UrlController extends Controller
{
    /**
     * Display a listing of the resource.
     * 
     * @return \Inertia\Response
     */
    public function index(): \Inertia\Response
    {
        return Inertia::render('Shorten/Index');
    }
    
    /**
     * Store a newly created shortened URL in storage.
     * 
     * @param \App\Http\Requests\StoreUrlRequest $request
     * @return \Inertia\Response
     * @throws \Illuminate\Validation\ValidationException
     */
    public function store(StoreUrlRequest $request): \Inertia\Response
    {
        $validated = $request->validated();

        sleep(3); // Simula um processamento demorado

        do {
            $short_url = substr(str_shuffle('0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'), 0, 6);
        } while (Url::where('short_url', $short_url)->exists());

        $url = Url::create([
            'original_url' => $validated['original_url'],
            'short_url' => $short_url,
        ]);

        return Inertia::render('Shorten/Index', [
            'shortenedUrl' => url($url->short_url),
        ]);
    }

    /**
     * Redirect to the original URL based on the short URL.
     * 
     * @param string $short_url
     * @return \Illuminate\Http\RedirectResponse
     */
    public function redirect(string $short_url): \Illuminate\Http\RedirectResponse
    {
        $url = Url::where('short_url', $short_url)->firstOrFail();
        $url->increment('click_count');
        return redirect()->to($url->original_url);
    }
}
