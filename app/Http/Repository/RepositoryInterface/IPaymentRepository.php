<?php

namespace App\Http\Repository\RepositoryInterface;

interface IPaymentRepository
{
    public function findById();
    public function findAll();
    public function create($validated);
    public function update($id, $validated);
    public function delete($id);
}
