<?php

namespace App\Console\Commands;

use App\enums\RentStatus;
use App\Http\Services\spec\IRentalFlowService;
use App\Models\Rental;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;

class StartDueRentals extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:start-due-rentals';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Başlama zamanı gelen kiralamaları başlatır.';

    public function __construct(private readonly IRentalFlowService $rentalFlowService)
    {
        parent::__construct();
    }

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $now = now();

        $rentals = Rental::where('start_date', '<=', $now)
            ->where('status', RentStatus::Approved->value)
            ->get();

        foreach ($rentals as $rental) {
            try {
                $rental = $this->rentalFlowService->start($rental->id);
                Log::info("Rental #{$rental->id} otomatik olarak başlatıldı.");
            } catch (\Throwable $e) {
                Log::error("Rental #{$rental->id} başlatılamadı: " . $e->getMessage());
            }
        }

    }
}
