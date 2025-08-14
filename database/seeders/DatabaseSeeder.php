<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        $this->call([
            RolePermissionSeeder::class,
        ]);

        $admin = User::factory()->create([
            'name' => 'ADMIN',
            'email' => 'admin@example.com',
            'password' => bcrypt('123456'),
        ]);

        $admin->assignRole('admin');

        $admin2 = User::factory()->create([
            'name' => 'admin',
            'email' => 'admin2@example.com',
            'password' => bcrypt('123456'),
        ]);

        $admin2->assignRole('admin');
    }
}
