<?php

namespace App\Http\Repository\RepositoryInterface;

interface ICategoryRepository
{
    public function findById();
    public function findAll();
    public function create($validated);
    public function update($id, $validated);
    public function delete($id);
}
