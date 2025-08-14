<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'slug'];

    // Bir kategoride birçok eşya olabilir
    public function items()
    {
        return $this->hasMany(Item::class);
    }
}
