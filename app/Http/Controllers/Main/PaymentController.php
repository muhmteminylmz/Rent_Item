<?php

namespace App\Http\Controllers\Main;

use App\Http\Controllers\Controller;
use App\Http\Requests\Payment\StorePaymentRequest;
use App\Http\Resources\PaymentResource;
use App\Http\Services\impl\PaymentService;
use App\Models\Payment;
use Iyzipay\Request;

class PaymentController extends Controller
{

    private PaymentService $paymentService;

    public function __construct()
    {
        $this->paymentService = new PaymentService();
    }

    public function makePayment(Request $request)
    {
        $result = $this->paymentService->pay([
            'price' => '1',
            'paid_price' => '1.2',
            'card_holder' => $request->card_holder,
            'card_number' => $request->card_number,
            'expire_month' => $request->expire_month,
            'expire_year' => $request->expire_year,
            'cvc' => $request->cvc,
            'basket_items' => [
                [
                    'id' => 'BI101',
                    'name' => 'USB',
                    'category1' => 'Electronics',
                    'category2' => 'Accessories',
                    'type' => \Iyzipay\Model\BasketItemType::PHYSICAL,
                    'price' => '1',
                ],
            ]
        ]);

        if ($result->getStatus() == 'success') {
            return response()->json(['message' => 'Ödeme başarılı']);
        } else {
            return response()->json(['error' => $result->getErrorMessage()], 400);
        }
        }
        function store(StorePaymentRequest $request)
        {
            $payment = Payment::create($request->validated());
            return new PaymentResource($payment);
        }

        public
        function update(StorePaymentRequest $request, Payment $payment)
        {
            $payment->update($request->validated());
            return new PaymentResource($payment);
        }

        public
        function show(Payment $payment)
        {
            return new PaymentResource($payment);
        }

        public
        function destroy(Payment $payment)
        {
            $payment->delete();
            return response()->json(['message' => 'Payment deleted successfully']);
        }
    }
