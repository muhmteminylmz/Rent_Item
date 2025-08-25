<?php

namespace App\Http\Requests\Payment;

use Illuminate\Foundation\Http\FormRequest;

class StorePaymentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check() && auth()->user()->hasRole(['admin', 'user']);
    }

    public function rules(): array
    {
        return [
            'rental_id'      => 'required|exists:rentals,id',
            'user_id'        => 'required|exists:users,id',
            'price'         => 'required|numeric|min:0.1',
            'paid_price'    => 'required|numeric|min:0.1',
            'card_holder'   => 'required|string|max:255',
            'card_number'   => 'required|string|digits_between:13,19',
            'expire_month'  => 'required|string|size:2',
            'expire_year'   => 'required|string|size:4',
            'cvc'           => 'required|string|size:3',
            'basket_items'              => 'required|array|min:1',
            'basket_items.*.id'         => 'required|string',
            'basket_items.*.name'       => 'required|string',
            'basket_items.*.category1'  => 'required|string',
            'basket_items.*.category2'  => 'nullable|string',
            'basket_items.*.type'       => 'required|in:PHYSICAL,VIRTUAL',
            'basket_items.*.price'      => 'required|numeric|min:0.1',
        ];
    }
}
