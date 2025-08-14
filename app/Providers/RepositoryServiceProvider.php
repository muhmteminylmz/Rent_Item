<?php

namespace App\Providers;

use App\Http\Repository\CategoryRepository;
use App\Http\Repository\ItemRepository;
use App\Http\Repository\PaymentRepository;
use App\Http\Repository\RentalRepository;
use App\Http\Repository\RepositoryInterface\ICategoryRepository;
use App\Http\Repository\RepositoryInterface\IItemRepository;
use App\Http\Repository\RepositoryInterface\IPaymentRepository;
use App\Http\Repository\RepositoryInterface\IRentalRepository;
use App\Http\Repository\RepositoryInterface\IUserRepository;
use App\Http\Repository\UserRepository;
use Illuminate\Support\ServiceProvider;

class RepositoryServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {

        $repositories = [
            ICategoryRepository::class => CategoryRepository::class,
            IItemRepository::class => ItemRepository::class,
            IPaymentRepository::class => PaymentRepository::class,
            IRentalRepository::class => RentalRepository::class,
            IUserRepository::class => UserRepository::class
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
