<?php

use App\Http\Controllers\Main\RentalFlowController;
use Illuminate\Support\Facades\Route;


Route::controller(RentalFlowController::class)
    ->prefix('rental')
    ->name('rental.')
    ->middleware(['web', 'auth','role:admin|user'])
    ->group(function () {
        Route::get('/{id}/show-actions', 'showWithActions')
            ->name('show.actions');

        Route::post('/{id}/return', 'markReturned')->name('return');
        Route::post('/{id}/cancel', 'cancel')->name('cancel');
        Route::post('/{id}/approve', 'approve')->name('approve');
        Route::post('/{id}/reject', 'reject')->name('reject');
        Route::post('/{id}/complete', 'complete')->name('complete');
    });

