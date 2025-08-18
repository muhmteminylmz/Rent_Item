<?php

namespace App\Http\Controllers\Main;

use App\enums\ItemStatus;
use App\enums\RentStatus;
use App\Exception\AuthException;
use App\helpers\utilities;
use App\Http\Controllers\Controller;
use App\Http\Requests\Rental\UpdateRentalRequest;
use App\Http\Requests\Rental\StoreRentalRequest;
use App\Http\Services\spec\IItemService;
use App\Http\Services\spec\IRentalService;
use App\Models\Rental;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class RentalController extends Controller
{
    public function __construct(private readonly IRentalService $rentalService, private readonly IItemService $itemService)
    {
    }

    //CRUD ISLEMLERI
    /**
     * Display a listing of the resource.
     */
    public function index()
    {

        $user = Auth::user();

        $rentals = $this->rentalService->getRentalsWithRelations(['item', 'renter', 'owner', 'payment'], $user);

        return Inertia::render('rental/index', [
            'rentals' => $rentals,
            'user_id' => $user->id,
            'is_admin' => utilities::is_admin(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        $items = $this->itemService->getAvailableItems();

        if (!$this->authorize('rent', $this->itemService->getById($request->item_id))) {
            throw new AuthException("Bu islemi yapmak icin yetkiniz yok.");
        }

        $selectedItem = $request->query('item_id')
            ? $items->firstWhere('id', (int)$request->query('item_id'))
            : null;

        return Inertia::render('rental/create', [
            'items' => $items,
            'user_id' => Auth::id(),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $rental = $this->rentalService->getById($id);

        if (!$this->authorize('ownerOrAdmin', $rental)) {
            throw new AuthException("Bu islemi yapmak icin yetkiniz yok.");
        }

        $items = $this->itemService->getAvailableItems();

        return Inertia::render('rental/edit', [
            'rental' => $rental,
            'items' => $items,
        ]);
    }

    public function store(StoreRentalRequest $request)
    {
        $data = $request->validated();
        $item = $this->itemService->getById($data['item_id']);

        try {
            $this->authorize('rent', $item);
        } catch (AuthorizationException $e) {
            Log::warning('Kiralama yetkisi reddedildi', [
                'user_id' => auth()->id(),
                'item_id' => $item->id,
                'owner_id' => $item->user_id,
                'item_status' => $item->status->value,
                'message' => $e->getMessage(),
            ]);
            return redirect()->back()->withErrors(['error' => 'Bu eşyayı kiralayamazsınız.(Sahibisin yada kirada)']);
        }

        $this->rentalService->create($request->validated());

        return redirect()->route('rental.index')
            ->with('success', 'Kiralama kaydı olusturuldu.');
    }

    public function update(UpdateRentalRequest $request, $rental_id)
    {
//        $this->get_rental_with_owner_check($rental->id);
        $this->rentalService->update($rental_id, $request->validated());

        return redirect()->route('rental.index')
            ->with('success', 'Kiralama kaydı guncellendi.');
    }

    public function show(Rental $rental)
    {
        $rental = $this->rentalService->getByIdWithRelations($rental->id, [
            'item.category',
            'renter',
            'owner',
            'payment',
        ]);

        $this->authorize('view', $rental);

        return inertia('Rental/Show', [
            'rental' => $rental
        ]);
    }

    public function destroy($id)
    {
        if (!Auth::user()->hasRole('admin')) {
            throw new AuthorizationException("Bu işlemi sadece admin yapabilir.");
        }

        $this->rentalService->delete($id);

        return redirect()->route('rental.index')
            ->with('success', 'Kiralama kaydı silindi.');
    }

}
