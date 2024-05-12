<?php

namespace App\Controller;

use App\Entity\Commande;
use App\Entity\Facture;
use App\Entity\Payment;
use App\Entity\User;
use App\Service\StripePaymentService;
use Doctrine\ORM\EntityManagerInterface;
use Lexik\Bundle\JWTAuthenticationBundle\Encoder\JWTEncoderInterface;
use Lexik\Bundle\JWTAuthenticationBundle\Event\JWTDecodedEvent;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class PaymentController extends AbstractController
{
    private $entityManager;
    private StripePaymentService $stripeService;
    public function __construct(EntityManagerInterface $entityManager,StripePaymentService $stripeService)
    {
        $this->entityManager = $entityManager;
        $this->stripeService = $stripeService;
    }
    #[Route('/api/get_payment', name: 'get_payment',methods: ['GET'])]
    public function get_payment(Request $request): Response
    {
        $payment_id = $request->get('id');

        if (empty($payment_id)){
            return new JsonResponse(['message' => 'payment not found'], Response::HTTP_NOT_FOUND);
        }

        $payment = $this->entityManager->getRepository(Payment::class)->findOneBy(['id' => $payment_id]);

        if (empty($payment)){
            return new JsonResponse(['message' => 'payment not found'], Response::HTTP_NOT_FOUND);
        }

        return new JsonResponse($this->EntityToJson($payment));
    }

    #[Route('/api/payment/create-payment-intent', name: 'create_payment_intent',methods: ["POST"])]
    public function createPaymentIntent(Request $request,JWTEncoderInterface $jwtManager): JsonResponse
    {
        $token = $request->headers->get('Authorization','');
        $token = str_replace('Bearer ', '', $token);

        $decodeed = $jwtManager->decode($token);
        $user_email = $decodeed["username"];

        if(empty($user_email)){
            return new JsonResponse(['error'=>'404'], Response::HTTP_BAD_REQUEST);
        }

        $user = $this->entityManager->getRepository(User::class)->findOneBy(['email' => $user_email]);

        if (empty($user)){
            return new JsonResponse(['message' => 'user not found'], Response::HTTP_NOT_FOUND);
        }

        $payload = json_decode($request->getContent(),true);
        $paymentMethodId = $payload['paymentMethodId'];
        $commande_id = $payload['commande_id'];
        $city = $payload['city'];
        $phone = $payload['phone'];
        $postal_code = $payload['postal_code'];
        $line1  = $payload['line1'];
        $country = $payload['country'];

        $commande = $this->entityManager->getRepository(Commande::class)->findOneBy(['id' => $commande_id]);

        $list_product = $commande->getListProduct();
        $products_qte = explode(",",$commande->getProductsQte());
        $price = 0;
        for ($i = 0; $i < sizeof($list_product); $i++) {
            $productPrice = (float)$list_product[$i]->getPrice();

            $productQuantity = (int)$products_qte[$i];

            $price += $productPrice * $productQuantity;
        }

        $paymentIntent = $this->stripeService->createPaymentIntent(
            round($price * 100),
            'eur',
            $paymentMethodId
        );

        $payment = new Payment();
        $payment->setDeletePayment(false);
        $payment->setCity($city);
        $payment->setPhone($phone);
        $payment->setPostalCode($postal_code);
        $payment->setCountry($country);
        $payment->setPaymentMethodId($paymentMethodId);
        $payment->setLine1($line1);
        $payment->setPriceTotal($price);
        $payment->setCommandeId($commande);
        $payment->setStatus(1);
        $now = new \DateTime('now');
        $payment->setCreateDate($now);

        $this->entityManager->persist($payment);
        $this->entityManager->flush();

        $facture = new Facture();
        $facture->setPaymentId($payment);
        $facture->setPriceTotal($price);
        $facture->setUserId($user);
        $facture->setDeleteFacture(false);
        $this->entityManager->persist($facture);
        $this->entityManager->flush();

        return new JsonResponse([
            'success' => true,
            'paymentIntentId' => $payment->getId(),
            'status' => $payment->getStatus(),
            'factur_id' => $facture->getId(),
        ]);
    }

    public function EntityToJson(Payment $payment)
    {
        $data = [
            'id' => $payment->getId(),
            'status' => $payment->getStatus(),
            'price_total' => $payment->getPriceTotal(),
            'is_delete' => $payment->isDeletePayment(),
            'commande_id' => $payment->getCommandeId()->getId(),
        ];

        return $data;
    }
}
