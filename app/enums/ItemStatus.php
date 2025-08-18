<?php

namespace App\enums;

enum ItemStatus: string
{
    case AVAILABLE = 'available';
    case RENTED = 'rented';
    case UNAVAILABLE = 'unavailable';

    public static function values(): array
    {
        return array_map(fn(self $status) => $status->value, self::cases());
    }

}
