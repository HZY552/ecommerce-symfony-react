<?php

namespace App\Controller;

use Doctrine\ORM\EntityManagerInterface;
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

    #[Route('/api/user/get_user_profile', name: 'app_api_user', methods: ['GET'])]
    public function get_user(Request $request, Security $security): JsonResponse
    {
        $user = $security->getUser();

        if(empty($user)){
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
