<?php

namespace App\Exception;


use Illuminate\Foundation\Exceptions\Handler as ExceptionHandler;
use Throwable;
use App\Exception;

class Handler extends ExceptionHandler
{
    /**
     * Hangi exception’lar loglanmayacak?
     */
    protected $dontReport = [
        //
    ];

    /**
     * Hangi inputlar validasyon hatasında gösterilmeyecek?
     */
    protected $dontFlash = [
        'current_password',
        'password',
        'password_confirmation',
    ];

    /**
     * Exception render'ları burada tanımlanır
     */
    public function register(): void
    {
        // Custom: ResourceNotFoundException → 404
        $this->renderable(function (ResourceNotFoundException $e, $request) {
            return response()->json([
                'error' => $e->getMessage()
            ], 404);
        });

        // Diğer özel exception'lar da burada tanımlanabilir
        // Örn: ValidationException, AuthorizationException, vb.
    }
}
