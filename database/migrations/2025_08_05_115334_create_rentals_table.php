<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\enums\RentStatus;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        Schema::create('rentals', function (Blueprint $table) {
            $table->id();

            $table->foreignId('item_id')->constrained()->onDelete('cascade');
            $table->foreignId('renter_id')->constrained('users')->onDelete('cascade'); // kiralayan
            $table->foreignId('owner_id')->constrained('users')->onDelete('cascade');  // eşya sahibi

            $table->date('start_date');
            $table->date('end_date');

            $table->decimal('total_price', 10, 2);

            $table->enum('status', RentStatus::values())->default(RentStatus::Pending->value);


            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rentals');
    }
};
