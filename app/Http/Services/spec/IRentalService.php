<?php

namespace App\Http\Services\spec;


use App\enums\RentStatus;

interface IRentalService
{
    public function getAll();

    public function getById($id);

    public function create($validated);

    public function update($id, $validated);

    public function delete($id);

    public function getRentalsForUser($user);

    public function getRentalsWithRelations(array $relations = [], $user = null);

    public function getByIdWithRelations(string $id, array $relations = []);
}
