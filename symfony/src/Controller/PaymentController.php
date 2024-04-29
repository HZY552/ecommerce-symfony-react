<?php

namespace App\Controller;

use App\Entity\Payment;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class PaymentController extends AbstractController
{
    private $entityManager;
    public function __construct(EntityManagerInterface $entityManager)
    {
        $this->entityManager = $entityManager;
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
