<?php

namespace App\Http\Controllers\Main;

use App\enums\ItemStatus;
use App\Exception\AuthException;
use App\Http\Controllers\Controller;
use App\Http\Requests\Item\StoreItemRequest;
use App\Http\Requests\Item\UpdateItemRequest;
use App\Http\Services\spec\IItemService;
use App\Models\Category;
use Illuminate\Auth\Access\AuthorizationException;
use Inertia\Inertia;

class ItemController extends Controller
{

    public function __construct(private IItemService $itemService)
    {
    }

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $items = $this->itemService->getAll();
        $user = auth()->user();

        return Inertia::render('item/index', [
            'items' => $items,
            'user' => $user,
            'message' => 'Itemler başarıyla listelendi.',
        ]);
    }

    public function create()
    {
        return Inertia::render('item/create', [
            'categories' => Category::all(),
            'user_id' => auth()->id(),
            'message' => 'Yeni item oluşturabilirsiniz.',
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreItemRequest $request)
    {
        $this->itemService->create($request->validated());

        return redirect()->route('item.index')
            ->with('message', 'item başarıyla oluşturuldu.');
    }

    public function update(UpdateItemRequest $request, $id)
    {
        try {
            $this->authorize('is_allowed_to_change_item', $this->itemService->getById($id));
        } catch (AuthorizationException $e) {
            return redirect()->back()->withErrors(['error' => 'Bu eşyayı silme yetkiniz yok.']);
        }

        $this->itemService->update($id,$request->validated());

        return redirect()->route('item.index')
            ->with('message', 'item başarıyla güncellendi.');
    }

    public function show($id)
    {
        $item = $this->itemService->getById($id);

        $item->load(['user', 'category']);

        return Inertia::render('item/show', [
            'item' => $item,
            'message' => 'item başarıyla bulundu.',
        ]);
    }

    public function edit(string $id)
    {
        $item = $this->itemService->getById($id);

        if ($item->user_id !== auth()->user()->id) {
            throw new AuthException('Bu itemi güncelleme yetkiniz yok.');
        }

        return Inertia::render('item/edit', [
            'item' => $item,
            'categories' => Category::select('id', 'name')->get(),
            'message' => 'item düzenleme ekranına hoşgeldiniz.',
        ]);
    }

    public function destroy($id)
    {
        try {
            $this->authorize('item_owner', $this->itemService->getById($id));
        } catch (AuthorizationException $e) {
            return redirect()->back()->withErrors(['error' => 'Bu eşyayı silme yetkiniz yok.']);
        }

        $this->itemService->delete($id);

        return redirect()->route('item.index')
            ->with('message', 'item başarıyla silindi.');
    }
}
