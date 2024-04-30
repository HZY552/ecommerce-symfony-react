<?php

namespace App\Controller;

use App\Entity\Category;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class CategoryController extends AbstractController
{
    private $entityManager;
    public function __construct(EntityManagerInterface $entityManager)
    {
        $this->entityManager = $entityManager;
    }
    #[Route('/api/category/get_all_category', name: 'app_get_all_category',methods: ['GET'])]
    public function get_all_category(): Response
    {
        $categorys = $this->entityManager->getRepository(Category::class)->findAll();

        if (empty($categorys)) {
            return new JsonResponse(['error'=>'Not found category'], Response::HTTP_NOT_FOUND);
        }

        $data = [];

        foreach ($categorys as $category) {
            $data_subcategory = [];

            foreach ($category->getSubCategories() as $subcategory) {
                $data_subcategory[] = [
                    'id' => $subcategory->getId(),
                    'name' => $subcategory->getName(),
                ];
            }

            $data[] = [
                'id' => $category->getId(),
                'name' => $category->getName(),
                'subcategory' => $data_subcategory
            ];
        }

        if (empty($data)){
            return new JsonResponse(['error'=>'Not found category'], Response::HTTP_NOT_FOUND);
        }

        return new JsonResponse($data, Response::HTTP_OK);
    }
}
