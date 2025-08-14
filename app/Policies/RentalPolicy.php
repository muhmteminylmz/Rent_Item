<?php

namespace App\Policies;

use App\enums\ItemStatus;
use App\Exception\AuthException;
use App\Exception\ConflictException;
use App\Models\Item;
use App\Models\Rental;
use App\Models\User;
use Illuminate\Support\Facades\Log;

class RentalPolicy
{
    /**
     * Create a new policy instance.
     */
    public function __construct()
    {
        //
    }

    public function ownerOrAdmin(User $user, Rental $rental): bool
    {
        return $user->id === $rental->owner_id || $user->hasRole('admin');
    }

    public function is_renter_or_admin(User $user, Rental $rental): bool
    {
        return $user->id === $rental->owner_id || $user->hasRole('admin');
    }

    public function is_owner(User $user, Rental $rental): bool
    {
        if ($user->id == $rental->owner_id) {
            return true;
        }
        return false;
    }

    public function is_renter(User $user, Rental $rental): bool
    {
        if ($user->id == $rental->renter_id) {
            return true;
        }
        return false;
    }
}
