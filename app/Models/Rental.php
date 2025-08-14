<?php

namespace App\Models;

use App\enums\RentStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Rental extends Model
{
    use HasFactory;

    /**
     * @var \Illuminate\Support\Carbon|mixed
     */
    public mixed $completed_at;
    protected $fillable = [
        'item_id',
        'renter_id',
        'owner_id',
        'start_date',
        'end_date',
        'completed_at',
        'total_price',
        'status',
    ];

    protected $casts = [
        'status' => RentStatus::class,
    ];

    // Kiralanan eşya
    public function item()
    {
        return $this->belongsTo(Item::class);
    }

    // Kiralayan kullanıcı
    public function renter()
    {
        return $this->belongsTo(User::class, 'renter_id');
    }

    // Eşya sahibi
    public function owner()
    {
        return $this->belongsTo(User::class, 'owner_id');
    }

    // Ödeme ilişkisi
    public function payment()
    {
        return $this->hasOne(Payment::class);
    }
}
