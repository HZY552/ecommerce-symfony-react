<?php

namespace App\Service;

use Stripe\Stripe;
use Stripe\PaymentIntent;

class StripePaymentService
{
    public function __construct(private string $secretKey)
    {
        Stripe::setApiKey($this->secretKey);
    }

    public function createPaymentIntent($amount, $currency, $paymentMethodId) {
        try {
            return PaymentIntent::create([
                'amount' => $amount,
                'currency' => $currency,
                'payment_method' => $paymentMethodId,
                'confirm' => true,
                'return_url' => 'http://localhost:3000/payment/success'
            ]);
        } catch (\Stripe\Exception\ApiErrorException $e) {
            throw new \Exception("Stripe API error: " . $e->getMessage());
        }
    }
}
