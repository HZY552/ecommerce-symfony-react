<?php

namespace App\Controller;

use App\Entity\Commande;
use App\Entity\Product;
use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use function Symfony\Component\Clock\now;

class CommandeController extends AbstractController
{
    private $entityManager;
    public function __construct(EntityManagerInterface $entityManager)
    {
        $this->entityManager = $entityManager;
    }
    #[Route('/api/get_commande/{id}', name: 'app_get_commande', methods: ['GET'])]
    public function get_commande(Request $request,$id): JsonResponse
    {
        if (empty($id)){
            return new JsonResponse(['message' => 'id not found'], Response::HTTP_NOT_FOUND);
        }

        $commande = $this->entityManager->getRepository(Commande::class)->findOneBy(['id' => $id]);

        if (empty($commande)){
            return new JsonResponse(['message' => 'commande not found'], Response::HTTP_NOT_FOUND);
        }

        return new JsonResponse($this->EntityToJson($commande), Response::HTTP_OK);
    }

    #[Route('/api/delete_commande', name: 'app_delete_commande', methods: ['DELETE'])]
    public function delete_commande(Request $request): JsonResponse
    {
        $id = $request->get('id');

        if (empty($id)){
            return new JsonResponse(['message' => 'id not found'], Response::HTTP_NOT_FOUND);
        }

        $commande = $this->entityManager->getRepository(Commande::class)->findOneBy(['id' => $id]);

        if (empty($commande)){
            return new JsonResponse(['message' => 'commande not found'], Response::HTTP_NOT_FOUND);
        }

        if ($commande->isDeleteCommande()){
            return new JsonResponse(['message' => 'Commande is deleted'], Response::HTTP_OK);
        }

        $commande->setDeleteCommande(true);
        $this->entityManager->persist($commande);
        $this->entityManager->flush();

        return new JsonResponse(['message' => 'Delete commande Success!'], Response::HTTP_OK);
    }

    #[Route('/api/commande/add_commande', name: 'app_add_commande', methods: ['POST'])]
    public function add_commande(Request $request): JsonResponse
    {
        $payload = json_decode($request->getContent(), true);
        $product_id = $payload['product_id'];
        $product_qte = $payload['products_qte'];

        if (empty($product_id)){
            return new JsonResponse(['message' => 'Products not found'], Response::HTTP_NOT_FOUND);
        }

        $commande = new Commande();
        $commande->setUserId($this->entityManager->getRepository(User::class)->findOneBy(['id' => $this->getUser()->getId()]));
        $now = new \DateTime('now');
        $commande->setDataCreated($now);
        foreach ($product_id as $id){
            $commande->addListProduct($this->entityManager->getRepository(Product::class)->find($id));
        }

        $commande->setProductsQte($product_qte);

        $commande->setDeleteCommande(false);
        $this->entityManager->persist($commande);
        $this->entityManager->flush();

        return new JsonResponse(['message' => 'Commande added Success!','commande_id' => $commande->getId() ], Response::HTTP_OK);
    }

    #[Route('/api/remove_product_in_commande', name: 'app_remove_product_in_commande', methods: ['POST'])]
    public function remove_product_in_commande(Request $request): JsonResponse
    {
        $payload = json_decode($request->getContent(), true);
        $product_ids = $payload['product_ids'];
        $commande_id = $payload['commande_id'];

        $commande = $this->entityManager->getRepository(Commande::class)->findOneBy(['id' => $commande_id]);
        if (empty($commande)){
            return new JsonResponse(['message' => 'commande not found'], Response::HTTP_NOT_FOUND);
        }

        $products_origine = $commande->getListProduct();

        if (sizeof($products_origine) <= 1){
            $commande->setDeleteCommande(true);
            $this->entityManager->persist($commande);
            $this->entityManager->flush();
            return new JsonResponse(['message' => 'Product removed Success!'], Response::HTTP_NOT_FOUND);
        }

        foreach ($products_origine as $product){
            $list_id_origin[] = $product->getId();
        }

        foreach ($product_ids as $id){
            if (in_array($id, $list_id_origin)){
                $commande->removeListProduct($this->entityManager->getRepository(Product::class)->find($id));
            }
        }

        $this->entityManager->persist($commande);
        $this->entityManager->flush();

        return new JsonResponse(['message' => 'Product removed Success!'], Response::HTTP_OK);
    }

    public function EntityToJson(Commande $commande)
    {
        foreach ($commande->getListProduct() as $product){
            $products[] = [
                'id' => $product->getId(),
                'name' => $product->getName(),
                'price' => $product->getPrice(),
                'subcategory' => $product->getSubcategory()->getName(),
                'marque' => $product->getMarque()->getName(),
                'image1' => $product->getImage1(),
            ];
        }

        $data = [
            'id' => $commande->getId(),
            'user_id' => [
                'id' => $commande->getUserId()->getId(),
                'lastname' => $commande->getUserId()->getLastname(),
                'firstname' => $commande->getUserId()->getFirstname(),
                'email' => $commande->getUserId()->getEmail(),
                'phone' => $commande->getUserId()->getPhone(),
                'address' => $commande->getUserId()->getAddress(),
            ],
            'data_created' => $commande->getDataCreated(),
            'list_product' => $products,
            'products_qte' => $commande->getProductsQte(),
        ];

        return $data;

    }
}
