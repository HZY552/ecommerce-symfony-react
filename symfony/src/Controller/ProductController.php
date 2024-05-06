<?php

namespace App\Controller;

use App\Entity\Category;
use App\Entity\Product;
use App\Entity\Subcategories;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class ProductController extends AbstractController
{

    private $entityManager;
    public function __construct(EntityManagerInterface $entityManager)
    {
        $this->entityManager = $entityManager;
    }

    #[Route('/api/get_all_product', name: 'app_get_all_product',methods: ['GET'])]
    public function get_all_product(): Response
    {
        $all_products = $this->entityManager->getRepository(Product::class)->findAll();

        if (empty($all_products)) {
            return new JsonResponse(['message' => 'No products found'], Response::HTTP_NOT_FOUND);
        }

        foreach ($all_products as $product) {
            if ($product->isShowProduct()){
                $product_data = [
                    $this->EntityToJson($product)
                ];
            }
        }

        if (sizeof($product_data) <= 0) {
            return new JsonResponse(['message' => 'No products found'], Response::HTTP_NOT_FOUND);
        }

        return new JsonResponse($product_data, Response::HTTP_OK);
    }

    #[Route('/api/get_product_by_id', name: 'app_get_product_by_id',methods: ['GET'])]
    public function get_product_by_id(Request $request): JsonResponse
    {
        $id = $request->query->get('id', '');

        if (empty($id)) {
            return new JsonResponse(['message' => 'No product found'], Response::HTTP_NOT_FOUND);
        }

        $product = $this->entityManager->getRepository(Product::class)->findOneBy(['id' => $id]);

        if (empty($product)) {
            return new JsonResponse(['message' => 'No product found'], Response::HTTP_NOT_FOUND);
        }

        return new JsonResponse($this->EntityToJson($product), Response::HTTP_OK);
    }

    #[Route('/api/get_product_by_key', name: 'app_get_product_by_key',methods: ['GET'])]
    public function get_product_by_key(Request $request): JsonResponse
    {
        $keyword = $request->query->get('key', '');

        if (empty($keyword)) {
            return new JsonResponse(['message' => 'No product found'], Response::HTTP_NOT_FOUND);
        }

        $products = $this->entityManager->getRepository(Product::class)->findProductByName($keyword);

        if (empty($products)) {
            return new JsonResponse(['message' => 'No product found with ' . $keyword], Response::HTTP_NOT_FOUND);
        }

        foreach ($products as $product) {
            if ($product->isShowProduct()){
                $product_data = [
                    $this->EntityToJson($product)
                ];
            }
        }

        return new JsonResponse($product_data, Response::HTTP_OK);
    }

    #[Route('/api/product/get_product_by_category/{category}', name: 'app_get_product_by_category',methods: ['GET'])]
    public function get_product_by_category($category): JsonResponse
    {

        if (empty($category)) {
            return new JsonResponse(['message' => 'No category found'], Response::HTTP_NOT_FOUND);
        }

        $category_entity = $this->entityManager->getRepository(Category::class)->findOneBy(['name' => $category]);

        foreach ($category_entity->getSubcategories()as $subcategory) {
            $list_subcategory[] = $subcategory->getId();
        }

        $products = $this->entityManager->getRepository(Product::class)->findAll();

        if (empty($products)) {
            return new JsonResponse(['message' => 'No category found with ' . $category], Response::HTTP_NOT_FOUND);
        }

        foreach ($products as $product) {
            if ($product->isShowProduct() && in_array($product->getSubcategory()->getId(),$list_subcategory)) {
                $product_data[] = $this->EntityToJson($product);
            }
        }

        if (empty($product_data)) {
            return new JsonResponse(['message' => 'No category found with ' . $category], Response::HTTP_NOT_FOUND);
        }

        return new JsonResponse($product_data, Response::HTTP_OK);
    }

    #[Route('/api/product/get_product_by_subcategory/{subcategory}', name: 'app_get_product_by_subcategory',methods: ['GET'])]
    public function get_product_by_subcategory($subcategory): JsonResponse
    {

        if (empty($subcategory)) {
            return new JsonResponse(['message' => 'No category found'], Response::HTTP_NOT_FOUND);
        }

        $subcategory_entity = $this->entityManager->getRepository(Subcategories::class)->findOneBy(['name' => $subcategory]);

        $products = $this->entityManager->getRepository(Product::class)->findBy(['subcategory' => $subcategory_entity]);

        if (empty($products)) {
            return new JsonResponse(['message' => 'No category found with ' . $subcategory], Response::HTTP_NOT_FOUND);
        }

        $product_data = [];

        foreach ($products as $product) {
            if ($product->isShowProduct()){
                $product_data[] = $this->EntityToJson($product);
            }
        }

        return new JsonResponse($product_data, Response::HTTP_OK);
    }

    public function EntityToJson(Product $product)
    {
        if ($product->isShowProduct()){
            return [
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

        return null;
    }
}
