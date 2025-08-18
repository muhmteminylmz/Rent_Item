<?php

namespace App\Http\Controllers\Main;

use App\Exception\AuthException;
use App\helpers\utilities;
use App\Http\Controllers\Controller;
use App\Http\Requests\Category\StoreCategoryRequest;
use App\Http\Requests\Category\UpdateCategoryRequest;
use App\Http\Services\spec\ICategoryService;
use App\Models\Category;
use Inertia\Inertia;

class CategoryController extends Controller
{

    public function __construct(private ICategoryService $categoryService)
    {
    }

    public function index()
    {
        $categories = $this->categoryService->getAll();

        return Inertia::render('category/index', [
            'categories' => $categories,
            'is_admin' => utilities::is_admin(),
            'message' => 'Kategoriler başarıyla listelendi.',
        ]);
    }

    public function create()
    {
        if ($this->authorize('create')) {
            throw new AuthException("Bu islemi yapmak icin yetkiniz yok.");
        }
        return Inertia::render('category/create', [
            'message' => 'Yeni kategori oluşturabilirsiniz.',
        ]);
    }

    public function store(StoreCategoryRequest $request)
    {
        $data = $request->validated();

        $this->categoryService->create($data);

        return redirect()->route('category.index')
            ->with('message', 'Kategori başarıyla oluşturuldu.');
    }

    public function show(string $id)
    {
        $category = $this->categoryService->getById($id);

        return Inertia::render('category/show', [
            'category' => $category,
            'message' => 'Kategori başarıyla bulundu.',
        ]);
    }

    public function edit(string $id)
    {
        if ($this->authorize('create')) {
            throw new AuthException("Bu islemi yapmak icin yetkiniz yok.");
        }

        $category = $this->categoryService->getById($id);

        return Inertia::render('category/edit', [
            'category' => $category,
            'message' => 'Kategori düzenleme ekranına hoşgeldiniz.',
        ]);
    }

    public function update(UpdateCategoryRequest $request, $id)
    {
        $data = $request->validated();

        $category = $this->categoryService->update($id, $data);

        return redirect()->route('category.index')
            ->with('message', 'Kategori başarıyla güncellendi.');
    }

    public function destroy(string $id)
    {
        if ($this->authorize('create')) {
            throw new AuthException("Bu islemi yapmak icin yetkiniz yok.");
        }

        $this->categoryService->delete($id);

        return redirect()->route('category.index')
            ->with('message', 'Kategori başarıyla silindi.');
    }
}
