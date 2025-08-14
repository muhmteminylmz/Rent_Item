<?php

namespace App\Http\Requests\Item;

use Illuminate\Foundation\Http\FormRequest;

class StoreItemRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check() && auth()->user()->hasRole(['admin', 'user']);
    }

    public function rules(): array
    {
        return [
            'user_id'        => 'required|exists:users,id',
            'category_id'    => 'required|exists:categories,id',
            'title'          => 'required|string|max:255',
            'description'    => 'nullable|string',
            'price_per_day'  => 'required|numeric|min:0',
            'location'       => 'required|string|max:255',
            'available_from' => 'required|date',
            'available_until'=> 'required|date|after_or_equal:available_from',
            'status'         => 'required|in:available,unavailable',
        ];
    }
}
