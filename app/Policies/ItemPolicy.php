<?php

namespace App\Policies;

use App\enums\ItemStatus;
use App\Exception\AuthException;
use App\Exception\ConflictException;
use App\Models\Item;
use App\Models\User;

class ItemPolicy
{
    /**
     * Create a new policy instance.
     */
    public function __construct()
    {
        //
    }

    public function item_owner(User $user, Item $item): bool
    {
        if ($item->user_id == $user->id) {
            return true;
        }
        return false;
    }

    public function is_allowed_to_change_item(User $user, Item $item): bool
    {
        if ($item->user_id == $user->id || $user->hasRole('admin')) {
            return true;
        }
        return false;
    }

    public function rent(User $user, Item $item): bool
    {

        $b1 = $item->user_id === $user->id;

        if ($item->status instanceof ItemStatus) {
            $statusValue = $item->status->value;
        } else {
            $statusValue = $item->status; // string olabilir
        }

        $b2 = $statusValue === ItemStatus::RENTED->value;

        if ($b1 || $b2) {
            return false;
        }

        return true;
    }
}
