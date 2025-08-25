<?php

namespace App\Http\Services\impl;

use App\Helpers\helpers;
use App\Http\Services\spec\IPaymentService;
use Iyzipay\Options;
use Iyzipay\Request\CreatePaymentRequest;
use Iyzipay\Model\Locale;
use Iyzipay\Model\Currency;
use Iyzipay\Model\Payment;
use Iyzipay\Model\PaymentCard;
use Iyzipay\Model\Buyer;
use Iyzipay\Model\Address;
use Iyzipay\Model\BasketItem;
use Iyzipay\Model\BasketItemType;
use Iyzipay\Model\PaymentChannel;
use Iyzipay\Model\PaymentGroup;

class PaymentService implements IPaymentService
{
    protected function getOptions(): Options
    {
        $options = new Options();
        $options->setApiKey(config('iyzico.api_key'));
        $options->setSecretKey(config('iyzico.secret_key'));
        $options->setBaseUrl(config('iyzico.base_url'));

        return $options;
    }

    public function pay(array $paymentData)
    {
        $options = $this->getOptions();

        $request = new CreatePaymentRequest();
        $request->setLocale(Locale::TR);
        $request->setConversationId("123456789");
        $request->setPrice($paymentData['price']);
        $request->setPaidPrice($paymentData['paid_price']);
        $request->setCurrency(Currency::TL);
        $request->setInstallment(1);
        $request->setBasketId("B67832");
        $request->setPaymentChannel(PaymentChannel::WEB);
        $request->setPaymentGroup(PaymentGroup::PRODUCT);

        // Kart bilgileri
        $paymentCard = new PaymentCard();
        $paymentCard->setCardHolderName($paymentData['card_holder']);
        $paymentCard->setCardNumber($paymentData['card_number']);
        $paymentCard->setExpireMonth($paymentData['expire_month']);
        $paymentCard->setExpireYear($paymentData['expire_year']);
        $paymentCard->setCvc($paymentData['cvc']);
        $paymentCard->setRegisterCard(0);
        $request->setPaymentCard($paymentCard);

        $buyer_user = helpers::active_user();

        // Kullanıcı bilgisi
        $buyer = new Buyer();
        $buyer->setId($buyer_user['id']);
        $buyer->setName($buyer_user['name']);
        $buyer->setSurname("Doe");
        $buyer->setGsmNumber("+905350000000");
        $buyer->setEmail($buyer_user['email']);
        $buyer->setIdentityNumber("74300864791");
        $buyer->setLastLoginDate("2022-10-05 12:43:35");
        $buyer->setRegistrationDate("2013-04-21 15:12:09");
        $buyer->setRegistrationAddress("Nidakule Göztepe, Merdivenköy Mah. Bora Sok. No:1");
        $buyer->setIp("85.34.78.112");
        $buyer->setCity("Istanbul");
        $buyer->setCountry("Turkey");
        $buyer->setZipCode("34732");
        $request->setBuyer($buyer);

        // Adres bilgileri
        $address = new Address();
        $address->setContactName($buyer_user['name']);
        $address->setCity("Istanbul");
        $address->setCountry("Turkey");
        $address->setAddress("Nidakule Göztepe, Merdivenköy Mah. Bora Sok. No:1");
        $address->setZipCode("34742");

        $request->setShippingAddress($address);
        $request->setBillingAddress($address);

        // Sepet
        $basketItems = [];

        foreach ($paymentData['basket_items'] as $index => $item) {
            $basketItem = new BasketItem();
            $basketItem->setId($item['id']);
            $basketItem->setName($item['name']);
            $basketItem->setCategory1($item['category1']);
            $basketItem->setCategory2($item['category2']);
            $basketItem->setItemType($item['type']);
            $basketItem->setPrice($item['price']);

            $basketItems[$index] = $basketItem;
        }

        $request->setBasketItems($basketItems);

        // Ödeme yap
        return Payment::create($request, $options);
    }
}
