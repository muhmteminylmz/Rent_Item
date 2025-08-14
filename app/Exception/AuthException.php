<?php

namespace App\Exception;

use RuntimeException;
class AuthException extends RuntimeException
{
    public function __construct($message)
    {
        parent::__construct($message);
    }
}
