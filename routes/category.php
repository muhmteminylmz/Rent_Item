<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Main\CategoryController;

Route::controller(CategoryController::class)
    ->prefix('category')
    ->name('category.')
    ->middleware('web')
    ->group(function () {
        Route::get('/', [CategoryController::class, 'index'])->name('index');
        Route::get('/{id}', 'show')
            ->where('id', '[0-9]+')
            ->name('show');
    });

Route::controller(CategoryController::class)
    ->prefix('category')
    ->name('category')
    ->middleware(['web', 'auth', 'role:admin'])
    ->group(function () {
        Route::get('/create', 'create')->name('create');
        Route::post('/store', 'store')->name('store');
        Route::get('/edit/{id}', 'edit')->name('edit');
        Route::post('/update/{id}', 'update')->name('update');
        Route::delete('/delete/{id}', 'destroy')->name('destroy');
    });

