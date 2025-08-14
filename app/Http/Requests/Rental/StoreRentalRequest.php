<?php

namespace App\Http\Requests\Rental;

use Illuminate\Foundation\Http\FormRequest;

class StoreRentalRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check() && auth()->user()->hasRole(['admin', 'user']);

    }

    public function rules(): array
    {
        return [
            'item_id'    => 'required|exists:items,id',
            'renter_id'  => 'required|exists:users,id',
            'owner_id'   => 'required|exists:users,id',
            'start_date' => 'required|date',
            'end_date'   => 'required|date|after_or_equal:start_date',
            'total_price'=> 'required|numeric|min:0',
            'status'     => 'required|in:pending,approved,completed,cancelled',
        ];
    }
}
