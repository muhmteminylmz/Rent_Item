<?php

namespace App\Models;

use App\enums\ItemStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Item extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'category_id',
        'title',
        'description',
        'price_per_day',
        'delayed_item_price_increase_rate',
        'delayed_item_price_per_day',
        'location',
        'available_from',
        'available_until',
        'status',
    ];

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($item) {
            if (empty($item->delayed_item_price_increase_rate)) {
                $item->delayed_item_price_increase_rate = 10;
            }
        });
    }

    protected $casts = [
        'status' => ItemStatus::class,
    ];

    // İlişkiler

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function rentals()
    {
        return $this->hasMany(Rental::class);
    }
}
