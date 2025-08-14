<?php

namespace App\Console\Commands;

use App\enums\RentStatus;
use App\Http\Services\spec\IRentalFlowService;
use App\Models\Rental;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;

class ProcessDeadlineExpired extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'rentals:charge-daily-process';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Kiralama fiyatlandirma ve otomatik uzatma islemi';

    public function __construct(protected IRentalFlowService $rentalFlowService)
    {
        parent::__construct();
    }

    /**
     * Execute the console command.
     */
    public function handle()
    {

        $rentals = Rental::where('status', RentStatus::Ongoing->value)
            ->get();

        foreach ($rentals as $rental) {
            try {
                $rental = $this->rentalFlowService->apply_daily_charge($rental->id);
                Log::info("Rental #{$rental->id} ücretlendirme işlemi otomatik olarak başlatıldı.");
            } catch (\Throwable $e) {
                Log::error("Rental #{$rental->id} ücretlendirme işlemi başlatılamadı: " . $e->getMessage());
            }
        }
        $this->info('Ucretlendirme işlemleri baslatildi.');
    }



}
