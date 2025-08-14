<?php

namespace App\Http\Services\spec;

use App\enums\ItemStatus;
use App\Exception\ResourceNotFoundException;
use App\Models\Item;

interface IItemService
{
    public function getAll();

    public function getById($id);

    public function create($validated);

    public function update($id, $validated);

    public function delete($id);

    public function getAvailableItems();

    //rental icin status degisimi
    public function updateStatus(string $id, string $newStatus);

    public function calculate_delayed_item_price_per_day($price_per_day, $delayed_item_price_increase_rate);
}
