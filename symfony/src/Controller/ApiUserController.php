<?php

namespace App\Controller;

use App\Entity\Commande;
use App\Entity\Facture;
use App\Entity\Payment;
use Doctrine\ORM\EntityManagerInterface;
use Lexik\Bundle\JWTAuthenticationBundle\Encoder\JWTEncoderInterface;
use Lexik\Bundle\JWTAuthenticationBundle\Exception\JWTDecodeFailureException;
use Lexik\Bundle\JWTAuthenticationBundle\Services\JWTTokenManagerInterface;
use Namshi\JOSE\JWT;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Bundle\SecurityBundle\Security;
use App\Entity\User;

class ApiUserController extends AbstractController
{
    private $entityManager;

    public function __construct(EntityManagerInterface $entityManager)
    {
        $this->entityManager = $entityManager;
    }

<<<<<<< HEAD
    #[Route('/api/user', name: 'app_api_user', methods: ['GET'])]
    public function get_user(Request $request,JWTEncoderInterface $jwtManager): JsonResponse
    {
        $token = $request->headers->get('Authorization','');
        $token = str_replace('Bearer ', '', $token);

        $decodeed = $jwtManager->decode($token);
        $user_email = $decodeed["username"];

        if(empty($user_email)){
=======
    #[Route('/api/user/get_user_profile', name: 'app_api_user', methods: ['GET'])]
    public function get_user(Request $request, Security $security): JsonResponse
    {
        $user = $security->getUser();

        if(empty($user)){
>>>>>>> bdd771d4a70d9b5ac305e6ff46e6892135d051ca
            return new JsonResponse(['error'=>'404'], Response::HTTP_BAD_REQUEST);
        }

        $user = $this->entityManager->getRepository(User::class)->findOneBy(['email' => $user->getUserIdentifier()]);

        if (!empty($user)){
            $user_info = [
                'id' => $user->getId(),
                'email' => $user->getEmail(),
                'roles' => $user->getRoles(),
                'firstName' => $user->getFirstName(),
                'lastName' => $user->getLastName(),
                'phone' => $user->getPhone(),
                'address' => $user->getAddress(),
            ];

            return new JsonResponse($user_info);
        }else{
            return new JsonResponse(['message' => 'User not found'], Response::HTTP_NOT_FOUND);
        }
    }

    #[Route('/api/user/commande/all', name: 'app_api_get_all_user_commande', methods: ['GET'])]
    public function get_all_user_commande(Request $request,JWTEncoderInterface $jwtManager): JsonResponse
    {
        $token = $request->headers->get('Authorization','');
        $token = str_replace('Bearer ', '', $token);

        $decodeed = $jwtManager->decode($token);
        $user_email = $decodeed["username"];

        if(empty($user_email)){
            return new JsonResponse(['error'=>'404'], Response::HTTP_BAD_REQUEST);
        }

        $user = $this->entityManager->getRepository(User::class)->findOneBy(['email' => $user_email]);

        $commandes = $this->entityManager->getRepository(Commande::class)->findBy(['user_id' => $user],['id' => 'ASC']);

        foreach ($commandes as $commande){
            if (!$commande->isDeleteCommande()){
                $product_qte_array = explode(",",$commande->getProductsQte());
                $iterationCount = 0;
                $products = [];
                $totalPrice = 0;
                foreach ($commande->getListProduct() as $product){

                    $products[] = [
                        'id' => $product->getId(),
                        'name' => $product->getName(),
                        'price' => $product->getPrice(),
                        'image1' => $product->getImage1(),
                        'qte' => $product_qte_array[$iterationCount],
                    ];

                    $totalPrice += $product->getPrice() * $product_qte_array[$iterationCount];
                    $iterationCount++;
                }

                $payment = $this->entityManager->getRepository(Payment::class)->findOneBy(['commande_id' => $commande->getId()]);

                $data[] = [
                    "id" => $commande->getId(),
                    "user_id" => $commande->getUserId()->getId(),
                    "products" => $products,
                    "product_qte" => $commande->getProductsQte(),
                    "date_create" => $commande->getDataCreated(),
                    "isdelete" => $commande->isDeleteCommande(),
                    "is_pay" => !empty($payment),
                    "totalPrice" => $totalPrice,
                    "facture_id" => $this->entityManager->getRepository(Facture::class)->findOneBy(['payment_id'=>$this->entityManager->getRepository(Payment::class)->findOneBy(['commande_id'=>$commande->getId()])->getId()])->getId(),
                ];
            }
        };

        return new JsonResponse($data);
    }

    #[Route('/api/user/facture/all', name: 'app_api_get_all_user_facture', methods: ['GET'])]
    public function get_all_user_facture(Request $request,JWTEncoderInterface $jwtManager): JsonResponse
    {
        $token = $request->headers->get('Authorization','');
        $token = str_replace('Bearer ', '', $token);

        $decodeed = $jwtManager->decode($token);
        $user_email = $decodeed["username"];

        if(empty($user_email)){
            return new JsonResponse(['error'=>'404'], Response::HTTP_BAD_REQUEST);
        }

        $user = $this->entityManager->getRepository(User::class)->findOneBy(['email' => $user_email]);

        $factures = $this->entityManager->getRepository(Facture::class)->findBy(['user_id' => $user]);

        foreach ($factures as $facture){
            $product_qte_array = explode(",",$facture->getPaymentId()->getCommandeId()->getProductsQte());
            $iterationCount = 0;
            $products = [];
            foreach ($facture->getPaymentId()->getCommandeId()->getListProduct() as $product){

                $products[] = [
                    'id' => $product->getId(),
                    'name' => $product->getName(),
                    'price' => $product->getPrice(),
                    'image1' => $product->getImage1(),
                    'qte' => $product_qte_array[$iterationCount],
                ];
            }

            $data[] = [
                "id" => $facture->getId(),
                "price" => $facture->getPriceTotal(),
                "payment_id" => $facture->getPaymentId()->getId(),
                "isdelete" => $facture->isDeleteFacture(),
                "commande_id" => $facture->getPaymentId()->getCommandeId()->getId(),
                "products" => $products,
                "payment_method_id" => $facture->getPaymentId()->getPaymentMethodId(),
                "date" => $facture->getPaymentId()->getCreateDate(),
                "user_email" => $facture->getUserId()->getEmail(),
                "phone" => $facture->getUserId()->getPhone(),
                "address" => $facture->getUserId()->getAddress(),
                "name" => $facture->getUserId()->getFirstname() . " " . $facture->getUserId()->getLastname(),
            ];
        }

        return new JsonResponse($data);
    }

    #[Route('/api/user/get_factureById/{id}', name: 'app_api_get_factureById', methods: ['GET'])]
    public function get_factureById(Request $request,JWTEncoderInterface $jwtManager,$id): JsonResponse
    {
        $token = $request->headers->get('Authorization','');
        $token = str_replace('Bearer ', '', $token);

        $decodeed = $jwtManager->decode($token);
        $user_email = $decodeed["username"];

        if(empty($user_email)){
            return new JsonResponse(['error'=>'404'], Response::HTTP_BAD_REQUEST);
        }

        $user = $this->entityManager->getRepository(User::class)->findOneBy(['email' => $user_email]);

        $facture = $this->entityManager->getRepository(Facture::class)->findOneBy(['id' => $id,'user_id' => $user]);

        $product_qte_array = explode(",",$facture->getPaymentId()->getCommandeId()->getProductsQte());
        $iterationCount = 0;
        $products = [];
        foreach ($facture->getPaymentId()->getCommandeId()->getListProduct() as $product){

            $products[] = [
                'id' => $product->getId(),
                'name' => $product->getName(),
                'price' => $product->getPrice(),
                'image1' => $product->getImage1(),
                'qte' => $product_qte_array[$iterationCount],
            ];
        }

        $data = [
            "id" => $facture->getId(),
            "price" => $facture->getPriceTotal(),
            "payment_id" => $facture->getPaymentId()->getId(),
            "isdelete" => $facture->isDeleteFacture(),
            "commande_id" => $facture->getPaymentId()->getCommandeId()->getId(),
            "products" => $products,
            "payment_method_id" => $facture->getPaymentId()->getPaymentMethodId(),
            "date" => $facture->getPaymentId()->getCreateDate(),
            "user_email" => $facture->getUserId()->getEmail(),
            "phone" => $facture->getUserId()->getPhone(),
            "address" => $facture->getUserId()->getAddress(),
            "name" => $facture->getUserId()->getFirstname() . " " . $facture->getUserId()->getLastname(),
        ];

        return new JsonResponse($data);
    }

    #[Route('/api/user/check/bytoken', name: 'app_api_get_user_by_token', methods: ['GET'])]
    public function get_user_by_token(Request $request,JWTEncoderInterface $jwtManager): JsonResponse
    {
        $token = $request->headers->get('Authorization','');
        $token = str_replace('Bearer ', '', $token);

        $decodeed = $jwtManager->decode($token);
        $user_email = $decodeed["username"];

        if(empty($user_email)){
            return new JsonResponse(['error'=>'404'], Response::HTTP_BAD_REQUEST);
        }

        $user = $this->entityManager->getRepository(User::class)->findOneBy(['email' => $user_email]);

        if (!empty($user)){
            $user_info = [
                'id' => $user->getId(),
                'email' => $user->getEmail(),
                'roles' => $user->getRoles(),
                'firstName' => $user->getFirstName(),
                'lastName' => $user->getLastName(),
                'phone' => $user->getPhone(),
                'address' => $user->getAddress(),
            ];

            return new JsonResponse($user_info);
        }else{
            return new JsonResponse(['message' => 'User not found'], Response::HTTP_NOT_FOUND);
        }
    }

    #[Route('/api/user/check/check_user', name: 'app_api_check_user', methods: ['GET'])]
    public function check_user(Request $request,JWTEncoderInterface $jwtManager)
    {
        $token = $request->headers->get('Authorization','');
        $token = str_replace('Bearer ', '', $token);

        try{
            $decodeed = $jwtManager->decode($token);

            if (!$decodeed) {
                return new JsonResponse(['message' => 'Invalid token'], Response::HTTP_UNAUTHORIZED);
            }

            return new Response('Token is valid', Response::HTTP_OK);

        }catch (JWTDecodeFailureException $e){
            return new JsonResponse(['error'=>'404'], Response::HTTP_NOT_FOUND);
        }
    }


    #[Route('/api/user/change_password', name: 'app_api_user_change_password', methods: ['POST'])]
    public function user_change_password(Request $request,UserPasswordHasherInterface $userPasswordHasher): JsonResponse
    {
        $payload = json_decode($request->getContent(),true);
        $user_email = $payload["email"];
        $new_password = $payload["new_password"];

        if(empty($user_email) || empty($new_password)){
            return new JsonResponse(['error'=>'404'], Response::HTTP_BAD_REQUEST);
        }

        $user = $this->entityManager->getRepository(User::class)->findOneBy(['email' => $user_email]);
        if (!empty($user)){
            $user->setPassword($userPasswordHasher->hashPassword($user, $new_password));

            $this->entityManager->persist($user);
            $this->entityManager->flush();
            return new JsonResponse(["message"=>"Password Changed"]);
        }else{
            return new JsonResponse(['message' => 'User not found'], Response::HTTP_NOT_FOUND);
        }
    }

    #[Route('/api/user/update', name: 'app_api_user_update', methods: ['PUT'])]
    public function update_user(Request $request, Security $security): JsonResponse
    {
        $user = $security->getUser();

        $payload = json_decode($request->getContent(), true);

        // Extract and validate each field individually
        $userEmail = $payload['email'] ?? null;
        $firstName = $payload['firstName'] ?? null;
        $lastName = $payload['lastName'] ?? null;
        $phone = $payload['phone'] ?? null;
        $address = $payload['address'] ?? null;

        if (!$userEmail) {
            return new JsonResponse(['message' => 'Email is required'], Response::HTTP_BAD_REQUEST);
        }

        try {
            $user = $this->entityManager->getRepository(User::class)->findOneBy(['email' => $userEmail]);

            if (!$user) {
                return new JsonResponse(['message' => 'User not found'], Response::HTTP_NOT_FOUND);
            }

            // Update user data, but only if each field is non-null
            if ($firstName) $user->setFirstName($firstName);
            if ($lastName) $user->setLastName($lastName);
            if ($phone) $user->setPhone($phone);
            if ($address) $user->setAddress($address);

            // Persist and flush changes to the database
            $this->entityManager->persist($user);
            $this->entityManager->flush();

            // Return updated user information
            return new JsonResponse([
                'id' => $user->getId(),
                'email' => $user->getEmail(),
                'roles' => $user->getRoles(),
                'firstName' => $user->getFirstName(),
                'lastName' => $user->getLastName(),
                'phone' => $user->getPhone(),
                'address' => $user->getAddress(),
            ]);
        } catch (\Exception $e) {
            return new JsonResponse(['message' => 'Server error: ' . $e->getMessage()], Response::HTTP_INTERNAL_SERVER_ERROR);
        }

    }
}
