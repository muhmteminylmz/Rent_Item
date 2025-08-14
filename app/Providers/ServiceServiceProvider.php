<?php

namespace App\Providers;

use App\Http\Services\impl\CategoryService;
use App\Http\Services\impl\ItemService;
use App\Http\Services\impl\PaymentService;
use App\Http\Services\impl\RentalFlowService;
use App\Http\Services\impl\RentalService;
use App\Http\Services\spec\ICategoryService;
use App\Http\Services\spec\IItemService;
use App\Http\Services\spec\IPaymentService;
use App\Http\Services\spec\IRentalFlowService;
use App\Http\Services\spec\IRentalService;
use Illuminate\Support\ServiceProvider;

class ServiceServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        $repositories = [
            ICategoryService::class => CategoryService::class,
            IItemService::class => ItemService::class,
            IPaymentService::class => PaymentService::class,
            IRentalService::class => RentalService::class,
            IRentalFlowService::class => RentalFlowService::class
        ];
        //Hangi impl eden class i referans alacagimizi belirliyoruz.
        foreach ($repositories as $interface => $implementation) {
            $this->app->bind($interface, $implementation);
        }
    }

    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        //
    }
}
