<?php

namespace App\Http\Requests\Rental;

use Illuminate\Foundation\Http\FormRequest;

class UpdateRentalRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return auth()->check() && auth()->user()->hasRole(['admin', 'user']);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $rentalId = $this->route('id');

        return [
            'item_id' => 'sometimes|required|exists:items,id',
            'renter_id' => 'sometimes|required|exists:users,id',
            'owner_id' => 'sometimes|required|exists:users,id',
            'start_date' => 'sometimes|required|date',
            'end_date' => 'sometimes|required|date|after_or_equal:start_date',
            'total_price' => 'sometimes|required|numeric|min:0',
            //'status' => 'sometimes|required|in:pending,active,completed,cancelled', // örnek durumlar
        ];
    }
}
