<?php

namespace App\Providers;

use App\Models\Item;
use App\Models\Rental;
use App\Policies\ItemPolicy;
use App\Policies\RentalFlowPolicy;
use App\Policies\RentalPolicy;
use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;

class AuthServiceProvider extends ServiceProvider
{
    /**
     * The policy mappings for the application.
     *
     * @var array<class-string, class-string>
     */
    protected $policies = [
        Item::class => ItemPolicy::class,
        Rental::class => RentalPolicy::class,
    ];

    /**
     * Register any authentication / authorization services.
     */
    public function boot(): void
    {
        $this->registerPolicies();
    }
}
