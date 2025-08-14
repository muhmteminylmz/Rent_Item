<?php

namespace App\Http\Services\spec;

use App\enums\RentStatus;

interface IRentalFlowService
{
    public function getById($id);

    public function markReturned(string $id);

    public function complete(string $id);

    public function cancel(string $id);

    public function approve(string $id);

    public function reject(string $id);

    public function start(string $id);

    public function updateStatus(string $id, RentStatus $newStatus);

    public function isOwnerOfRental(string $id);

    public function isRenterOfRental(string $id);

    public function apply_daily_charge($id);
}
