<?php

namespace App\helpers;

class utilities
{

    public static function is_admin()
    {
        return auth()->user()->hasRole('admin');
    }
}
