<?php

namespace App\Http\Services\impl;

use App\Exception\AuthException;
use App\Exception\ConflictException;
use App\Exception\ResourceNotFoundException;
use App\helpers\utilities;
use App\Http\Services\spec\ICategoryService;
use App\Models\Category;

class CategoryService implements ICategoryService
{

    public function getAll()
    {
        return Category::all();
    }

    public function getById($id)
    {
        $category = Category::find($id);

        if (!$category) {
            throw new ResourceNotFoundException("Kategori bulunamadı.");
        }

        return $category;
    }

    public function create($validated)
    {
        if (!utilities::is_admin()){
            throw new AuthException("Bu islemi yapmak icin yetkiniz yok.");
        }

        if (Category::where('name', $validated['name'])->exists()) {
            throw new ConflictException("Kategori adı zaten mevcut.");
        }

        if (Category::where('slug', $validated['slug'])->exists()) {
            throw new ConflictException("Kategori slug zaten mevcut.");
        }

        return Category::create($validated);
    }

    public function update($id, $validated)
    {
        if (!utilities::is_admin()){
            throw new AuthException("Bu islemi yapmak icin yetkiniz yok.");
        }

        $category = $this->getById($id);

        $category->update($validated);

        return $category;
    }

    public function delete($id)
    {
        if (!utilities::is_admin()){
            throw new AuthException("Bu islemi yapmak icin yetkiniz yok.");
        }

        $this->getById($id);
        Category::destroy($id);
    }
}
