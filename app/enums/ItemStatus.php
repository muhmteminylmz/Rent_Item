<?php

namespace App\enums;

enum ItemStatus: string
{
    case AVAILABLE = 'available';
    case RENTED = 'rented';
    case UNAVAILABLE = 'unavailable';

}
