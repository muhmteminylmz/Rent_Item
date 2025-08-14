<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    use HasFactory;

    protected $fillable = [
        'rental_id',
        'user_id',
        'amount',
        'payment_method',
        'payment_status',
        'paid_at',
    ];

    // Kiralama ilişkisi
    public function rental()
    {
        return $this->belongsTo(Rental::class);
    }

    // Ödemeyi yapan kullanıcı
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
