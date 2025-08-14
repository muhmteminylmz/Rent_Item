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
            'amount'         => 'required|numeric|min:0',
            'payment_method' => 'required|string|in:credit_card,debit_card,cash,paypal',
            'payment_status' => 'required|string|in:pending,paid,failed',
            'paid_at'        => 'nullable|date',
        ];
    }
}
