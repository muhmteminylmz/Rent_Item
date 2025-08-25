<?php

use Illuminate\Console\Scheduling\Schedule;

return function (Schedule $schedule) {
    // Komut her dakikada bir çalışsın
    $schedule->command('rentals:start-due')->everyFiveSeconds();
    $schedule->command('rentals:charge-daily-process')->everyMinute();
};
