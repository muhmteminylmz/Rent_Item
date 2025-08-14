<?php

namespace App\Http\Services\spec;

interface ICategoryService
{

    public function getAll();
    public function getById($id);
    public function create($validated);
    public function update($id, $validated);
    public function delete($id);
}
