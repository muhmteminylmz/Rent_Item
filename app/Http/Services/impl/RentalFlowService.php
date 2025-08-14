<?php

namespace App\Http\Services\impl;

use App\enums\ItemStatus;
use App\enums\RentStatus;
use App\Exception\ResourceNotFoundException;
use App\Http\Services\spec\IItemService;
use App\Http\Services\spec\IRentalFlowService;
use App\Models\Rental;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Support\Facades\Auth;

class RentalFlowService implements IRentalFlowService
{
    //FLOW ISLEMLERI
    public function __construct(private readonly IItemService $itemService)
    {
    }

    public function getById($id)
    {
        $rental = Rental::with(['item.category', 'owner', 'renter', 'payment'])->find($id);


        if (!$rental) {
            throw new ResourceNotFoundException("Kiralama bilgisi bulunamadı.");
        }

        return $rental;
    }

    public function markReturned(string $id): void
    {
        $rental = $this->isRenterOfRental($id);

        $rental->status = RentStatus::WaitingReturnApproval->value;
        $rental->save();
    }

    public function complete(string $id): void
    {
        $rental = $this->isOwnerOfRental($id);

        $rental->status = RentStatus::Completed->value;
        $rental->completed_at = now();

        $this->itemService->updateStatus($rental->item_id, ItemStatus::AVAILABLE->value);

        $rental->save();
    }

    public function cancel(string $id): void
    {
        $rental = $this->isRenterOfRental($id);

        $this->updateStatus($id, RentStatus::Cancelled);
        $rental = $this->getById($id);
        $this->itemService->updateStatus($rental->item_id, ItemStatus::AVAILABLE->value);
    }

    public function approve(string $id): void
    {
        $rental = $this->isOwnerOfRental($id);

        $this->updateStatus($id, RentStatus::Approved);
    }

    public function reject(string $id): void
    {
        $rental = $this->isOwnerOfRental($id);

        $this->updateStatus($id, RentStatus::Rejected);

        $this->itemService->updateStatus($rental->item_id, ItemStatus::AVAILABLE->value);
    }

    //SCHEDULER
    public function start(string $id): void
    {
        //TODO PAYMENT
        $this->updateStatus($id, RentStatus::Ongoing);
    }

    public function updateStatus(string $id, RentStatus $newStatus): void
    {
        $rental = $this->getById($id);
        $current = $rental->status;

        $validTransitions = match ($current) {
            RentStatus::Pending => [RentStatus::Approved, RentStatus::Rejected, RentStatus::Cancelled],
            RentStatus::Approved => [RentStatus::Ongoing],
            RentStatus::Ongoing => [RentStatus::WaitingReturnApproval],
            RentStatus::WaitingReturnApproval => [RentStatus::Completed],
            default => [],
        };

        if (!in_array($newStatus, $validTransitions, true)) {
            throw new \LogicException("Geçersiz durum geçişi: $current->value -> $newStatus->value");
        }

        $rental->status = $newStatus;

        if ($newStatus === RentStatus::Completed) {
            $rental->completed_at = now();
            $this->itemService->updateStatus($rental->item_id, ItemStatus::AVAILABLE->value);
        }

        $rental->save();
    }

    //TODO: Policy yapilabilir.
    public function isOwnerOfRental(string $id): Rental
    {
        $rental = $this->getById($id);

        if ($rental->owner_id !== Auth::id()) {
            abort(403, "Bu işlemi yapmak için yetkiniz yok.");
        }
        return $rental;
    }

    //TODO: Policy yapilabilir.
    public function isRenterOfRental(string $id): Rental
    {
        $rental = $this->getById($id);

        if ($rental->renter_id !== Auth::id()) {
            abort(403, "Bu işlemi yapmak için yetkiniz yok.");
        }
        return $rental;
    }

    //SCHEDULER
    public function apply_daily_charge($id)
    {
        $rental = $this->getById($id);

        if ($rental->end_date < now()) {
            $item = $this->itemService->getById($rental->item_id);
            $rental->total_price += $item->delayed_item_price_per_day;
        }
        else{
            $item = $this->itemService->getById($rental->item_id);
            $rental->total_price += $item->price_per_day;
        }

        $rental->save();
    }
}
