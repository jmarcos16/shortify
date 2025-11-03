<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreUrlRequest;
use App\Http\Requests\UpdateUrlRequest;
use App\Models\Url;
use Inertia\Inertia;

class UrlController extends Controller
{
    public function index()
    {
        return Inertia::render('Shorten/Index');
    }
    
    public function store(StoreUrlRequest $request)
    {
        $validated = $request->validated();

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

    public function redirect(string $short_url)
    {
        $url = Url::where('short_url', $short_url)->firstOrFail();
        $url->increment('click_count');
        return redirect()->to($url->original_url);
    }
}
