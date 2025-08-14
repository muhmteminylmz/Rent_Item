<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

class RolePermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Yetkiler
        //Permission::create(['name' => 'edit articles']);
        //Permission::create(['name' => 'delete articles']);

        // Roller
        $adminRole = Role::create(['name' => 'admin']);
        $userRole = Role::create(['name' => 'user']);

        // Yetkileri rollere ata
        //$adminRole->givePermissionTo(['edit articles', 'delete articles']);
        //$writerRole->givePermissionTo(['edit articles']);
    }
}
