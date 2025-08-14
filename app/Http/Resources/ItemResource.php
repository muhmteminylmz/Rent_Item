<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ItemResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'              => $this->id,
            'title'           => $this->title,
            'description'     => $this->description,
            'price_per_day'   => $this->price_per_day,
            'location'        => $this->location,
            'available_from'  => $this->available_from,
            'available_until' => $this->available_until,
            'status'          => $this->status,
            'user'            => new UserResource($this->whenLoaded('user')),
            'category'        => new CategoryResource($this->whenLoaded('category')),
        ];
    }
}
