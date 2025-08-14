<?php

namespace App\Http\Controllers\Main;

use App\enums\RentStatus;
use App\Http\Controllers\Controller;
use App\Http\Services\spec\IRentalFlowService;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class RentalFlowController extends Controller
{
    public function __construct(
        private readonly IRentalFlowService $rentalFlowService
    ) {
    }

    public function showWithActions($id)
    {
        $rental = $this->rentalFlowService->getById($id);
        $authUserId = auth()->id();

        return Inertia::render('rentalFlow/rentalShowWithActions', [
            'rental' => $rental,
            'authUserId' => $authUserId,
        ]);
    }

    public function markReturned($id)
    {
        $rental = $this->rentalFlowService->getById($id);
        try {
            $this->authorize('is_renter_or_admin', $rental);
            $this->rentalFlowService->markReturned($id);
            return back()->with('success', 'Teslim bildiriminiz alındı, onay bekleniyor.');
        } catch (AuthorizationException $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    public function complete($id)
    {
        $rental = $this->rentalFlowService->getById($id);
        try {
            $this->authorize('ownerOrAdmin', $rental);
            $this->rentalFlowService->complete($id);
            return back()->with('success', 'Kiralama başarıyla tamamlandı.');
        } catch (AuthorizationException $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    public function approve($id)
    {
        $rental = $this->rentalFlowService->getById($id);
        try {
            $this->authorize('ownerOrAdmin', $rental);
            $this->rentalFlowService->approve($id);
            return back()->with('success', 'Kiralama isteği onaylandı.');
        } catch (AuthorizationException $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    public function reject($id)
    {
        $rental = $this->rentalFlowService->getById($id);
        try {
            $this->authorize('ownerOrAdmin', $rental);
            $this->rentalFlowService->reject($id);
            return back()->with('success', 'Kiralama isteği reddedildi.');
        } catch (AuthorizationException $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    public function cancel($id)
    {
        $rental = $this->rentalFlowService->getById($id);
        try {
            $this->authorize('is_renter_or_admin', $rental);
            $this->rentalFlowService->cancel($id);
            return back()->with('success', 'Kiralama iptal edildi.');
        } catch (AuthorizationException $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    public function start($id)
    {
        try {
            $this->rentalFlowService->start($id);
            return back()->with('success', 'Kiralama başlatıldı.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Bir hata oluştu: ' . $e->getMessage()]);
        }
    }

}
