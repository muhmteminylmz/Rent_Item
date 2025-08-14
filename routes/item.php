<?php

use Illuminate\Support\Facades\Route;
use \App\Http\Controllers\Main\ItemController;

//Route::get('/', [ItemController::class, 'index'])->name('item.index')
//    ->prefix('item');

Route::controller(ItemController::class)
    ->prefix('item')
    ->name('item.')
    ->middleware('web')
    ->group(function (){
        Route::get('/', [ItemController::class, 'index'])->name('index');
        Route::get('/{id}', [ItemController::class, 'show'])->whereNumber('id')->name('show');

    });

Route::controller(ItemController::class)
    ->prefix('item')
    ->name('item.')
    ->middleware(['web', 'auth','role:admin|user'])
    ->group(function () {
        Route::get('/create', 'create')->name('create');
        Route::post('/store', 'store')->name('store');
        Route::get('/edit/{id}', 'edit')->name('edit');
        Route::put('/update/{id}', 'update')->name('update');
        Route::delete('/delete/{id}', 'destroy')->name('destroy');
    });

