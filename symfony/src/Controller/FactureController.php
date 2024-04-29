<?php

namespace App\Controller;

use App\Entity\Facture;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class FactureController extends AbstractController
{
    private $entityManager;
    public function __construct(EntityManagerInterface $entityManager)
    {
        $this->entityManager = $entityManager;
    }

    #[Route('/api/get_facture', name: 'app_get_facture')]
    public function get_facture(Request $request): Response
    {
        $facture_id = $request->get('id');

        if (empty($facture_id)) {
            return new JsonResponse(['message' => 'facture id not found'], Response::HTTP_NOT_FOUND);
        }

        $facture = $this->entityManager->getRepository(Facture::class)->findOneBy(['id' => $facture_id]);

        if (empty($facture)){
            return new JsonResponse(['message' => 'facture not found'], Response::HTTP_NOT_FOUND);
        }

        return new JsonResponse($this->EntityToJson($facture));
    }

    public function EntityToJson(Facture $facture)
    {
        $data = [
            'id' => $facture->getId(),
            'payment_id' => $facture->getPaymentId()->getId(),
            'is_delete' => $facture->isDeleteFacture(),
            'user_id' => $facture->getUserId()->getId(),
        ];

        return $data;
    }
}
