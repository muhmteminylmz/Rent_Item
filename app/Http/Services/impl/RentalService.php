<?php

namespace App\Http\Services\impl;

use App\enums\ItemStatus;
use App\enums\RentStatus;
use App\Exception\ResourceNotFoundException;
use App\Http\Requests\Rental\UpdateRentalRequest;
use App\Http\Services\spec\IItemService;
use App\Http\Services\spec\IRentalService;
use App\Models\Rental;
use Illuminate\Database\Eloquent\Collection;

class RentalService implements IRentalService
{
    public function __construct(private readonly IItemService $itemService)
    {
    }

    public function getAll()
    {
        return Rental::all();
    }

    public function getById($id)
    {
        $rental = Rental::find($id);

        if (!$rental) {
            throw new ResourceNotFoundException("Kiralama bilgisi bulunamadı.");
        }

        return $rental;
    }

    public function getAv()
    {

    }

    public function create($validated)
    {

        $rental = Rental::create($validated);

        $rental->status = RentStatus::Pending->value;
        $rental->save();

        $this->itemService->updateStatus($rental->item_id, ItemStatus::RENTED->value);

        return $rental;
    }

    public function update($id, $validated)
    {
        $rental = $this->getById($id);
        $rental->update($validated);

        return $rental;
    }

    public function delete($id)
    {
        $rental = $this->getById($id);

        $this->itemService->updateStatus($rental->item_id, ItemStatus::AVAILABLE->value);
        $rental->delete();
    }

    public function getRentalsForUser($user, $withRelations = ['item', 'renter', 'owner', 'payment']): Collection
    {
        return Rental::with($withRelations)
            ->when(!$user->hasRole('admin'), function ($query) use ($user) {
                $query->where(function ($q) use ($user) {
                    $q->where('renter_id', $user->id)
                        ->orWhere('owner_id', $user->id);
                });
            })
            ->latest()
            ->get();
    }

    public function getRentalsWithRelations(array $relations = [], $user = null): Collection
    {
        $query = Rental::query();

        if (!empty($relations)) {
            $query = $query->with($relations);
        }

        if ($user && !$user->hasRole('admin')) {
            $query->where(function($q) use ($user) {
                $q->where('renter_id', $user->id)
                    ->orWhere('owner_id', $user->id);
            });
        }

        return $query->latest()->get();
    }

    public function getByIdWithRelations(string $id, array $relations = []): Rental
    {
        $rental = Rental::with($relations)->find($id);

        if (!$rental) {
            throw new ResourceNotFoundException("Kiralama bilgisi bulunamadı.");
        }

        return $rental;
    }

}
