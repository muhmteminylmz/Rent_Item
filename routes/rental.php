<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Main\RentalController;

Route::controller(RentalController::class)
    ->prefix('rental')
    ->name('rental.')
    ->middleware(['web', 'auth','role:admin|user'])
    ->group(function () {
        Route::get('/', [RentalController::class, 'index'])->name('index');

        Route::get('/create', [RentalController::class, 'create'])->name('create');

        Route::post('/', [RentalController::class, 'store'])->name('store');

        Route::get('/{id}/edit', [RentalController::class, 'edit'])->name('edit');

        Route::put('/{id}', [RentalController::class, 'update'])->name('update');

        Route::get('/{rental}', [RentalController::class, 'show'])->name('show');

        Route::delete('/{id}', [RentalController::class, 'destroy'])->name('destroy');
    });



