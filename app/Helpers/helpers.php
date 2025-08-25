<?php

namespace App\Helpers;

use Illuminate\Support\Facades\Auth;

if (!function_exists('user')) {
    function user()
    {
        return session()->get('user') ?? Auth::user();
    }
}

class helpers
{

    public static function is_admin()
    {
        return auth()->user()->hasRole('admin');
    }

    public static function active_user($key = null)
    {
        $user = session('user');
        return $key ? ($user[$key] ?? null) : $user;
    }
}
