<?php

namespace App\Exception;

use RuntimeException;

class ResourceNotFoundException extends RuntimeException
{
    public function __construct($message)
    {
        parent::__construct($message);
    }
}
