<?php

namespace App\Controller;

use App\Entity\Product;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class ProductController extends AbstractController
{

    private $entityManager;
    public function __construct(EntityManagerInterface $entityManager)
    {
        $this->entityManager = $entityManager;
    }

    #[Route('/api/get_all_product', name: 'app_product')]
    public function index(): Response
    {
        $all_products = $this->entityManager->getRepository(Product::class)->findAll();

        if (empty($all_products)) {
            return new JsonResponse(['message' => 'No products found'], Response::HTTP_NOT_FOUND);
        }

        $product_data = [];

        foreach ($all_products as $product) {
            if ($product->isShowProduct()){
                $product_data[] = [
                    'id' => $product->getId(),
                    'name' => $product->getName(),
                    'price' => $product->getPrice() . '€',
                    'description' => $product->getDiscription(),
                    'image1' => $product->getImage1(),
                    'image2' => $product->getImage2(),
                    'image3' => $product->getImage3(),
                    'image4' => $product->getImage4(),
                    'stock' => $product->getStock(),
                    'marque' => $product->getMarque()->getName(),
                    'category' => $product->getSubcategory()->getMainCatrgory()->getName(),
                    'subcategory' => $product->getSubcategory()->getName()
                ];
            }
        }

        if (sizeof($product_data) <= 0) {
            return new JsonResponse(['message' => 'No products found'], Response::HTTP_NOT_FOUND);
        }

        return new JsonResponse($product_data, Response::HTTP_OK);
    }
}
