<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\enums\ItemStatus;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        Schema::create('items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('category_id')->constrained()->onDelete('set null')->nullable();
            $table->string('title');
            $table->text('description');
            $table->decimal('price_per_day', 10, 2);
            $table->decimal('delayed_item_price_per_day');
            $table->decimal('delayed_item_price_increase_rate');
            $table->string('location')->nullable();
            $table->date('available_from')->nullable();
            $table->date('available_until')->nullable();

            $table->enum('status', ItemStatus::values())->default(ItemStatus::AVAILABLE->value);
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('items');
    }
};
