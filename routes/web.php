<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

Route::get('/shorten', [App\Http\Controllers\UrlController::class, 'index'])->name('shorten.index');
Route::post('/shorten', [App\Http\Controllers\UrlController::class, 'store'])->name('shorten.store');
Route::get('/{short_url}', [App\Http\Controllers\UrlController::class, 'redirect'])->name('shorten.redirect');

require __DIR__.'/settings.php';
