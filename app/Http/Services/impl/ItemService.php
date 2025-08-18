<?php

namespace App\Http\Services\impl;

use App\enums\ItemStatus;
use App\Exception\AuthException;
use App\Exception\ResourceNotFoundException;
use App\Http\Services\spec\IItemService;
use App\Models\Item;
use Illuminate\Database\Eloquent\Collection;

const DEFAULT_DELAYED_ITEM_PRICE_INCREASE_RATE = 10;

class ItemService implements IItemService
{
    public function getAll()
    {
        return Item::all();
    }

    public function getById($id)
    {
        $item = Item::find($id);

        if (!$item) {
            throw new ResourceNotFoundException("Eşya bulunamadı.");
        }

        return $item;
    }

    public function create($validated)
    {

        $validated['delayed_item_price_per_day'] = $this
            ->calculate_delayed_item_price_per_day($validated['price_per_day'], DEFAULT_DELAYED_ITEM_PRICE_INCREASE_RATE);

        $item = Item::create($validated);

        return $item;
    }

    public function update($id, $validated)
    {
        $item = $this->getById($id);

        //TODO updateStatus ile status kotrnol yapilarak degistiriliyor, ancak ardından update ile tekrar değiştiriliyor.
        $this->updateStatus($id, $item->status->value);

        $item->update($validated);

        return $item;
    }

    public function delete($id)
    {
        $item = $this->getById($id);

        if (($item->user_id !== auth()->id) && !auth()->user()->hasRole('admin')) {
            throw new AuthException('Bu itemi silme yetkiniz yok.');
        }

        Item::destroy($id);
    }

    public function getAvailableItems(): Collection
    {
        return Item::where('status', 'available')->get();
    }

    //rental icin status degisimi
    public function updateStatus(string $id, string $newStatus): void
    {
        try {
            $newStatus = ItemStatus::from($newStatus);
        } catch (\Exception $e) {
            throw new ResourceNotFoundException("Geçersiz bir durum girdiniz.");
        }

        $item = $this->getById($id);
        $current = $item->status;

        $validTransitions = match ($current) {
            ItemStatus::AVAILABLE => [ItemStatus::RENTED, ItemStatus::UNAVAILABLE, ItemStatus::AVAILABLE],
            ItemStatus::RENTED, ItemStatus::UNAVAILABLE => [ItemStatus::AVAILABLE],
        };

        if (!in_array($newStatus, $validTransitions, true)) {
            throw new \LogicException("Geçersiz durum geçişi: $current->value -> $newStatus->value");
        }

        $item->status = $newStatus->value;

        $item->save();
    }

    public function calculate_delayed_item_price_per_day($price_per_day, $delayed_item_price_increase_rate): float|int
    {
        return $price_per_day + ($price_per_day * 1/$delayed_item_price_increase_rate);
    }
}
