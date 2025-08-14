<?php

namespace App\Exception;

use RuntimeException;
class ConflictException extends RuntimeException
{
    public function __construct($message)
    {
        parent::__construct($message);
    }
}
