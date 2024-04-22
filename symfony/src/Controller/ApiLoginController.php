<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;

class ApiLoginController extends AbstractController
{   

    private $entityManager;
    private $userPasswordHasher;
    public function __construct(EntityManagerInterface $entityManager,UserPasswordHasherInterface $userPasswordHasher)
    {
        $this->entityManager = $entityManager;
        $this->userPasswordHasher = $userPasswordHasher;
    }

    #[Route('/api/login', name: 'login_check', methods: ['POST'])]
    public function index(Request $request): JsonResponse
    {   
        $data = json_decode($request->getContent(), true);

        $email = $data['email'] ?? null;
        $password = $data['password'] ?? null;

        if (empty($email) || empty($password)) {
            return $this->json([
                'error' => 'Email and password are required.'
            ], JsonResponse::HTTP_BAD_REQUEST);
        }

        $user = $this->getUserByEmail($email);

        if (!$user || !$this->userPasswordHasher->isPasswordValid($user, $password)) {
            return $this->json(['error' => 'Invalid credentials'], 401);
        }

        // return $this->json(['Message' => 'Logged in successfully.'], Response::HTTP_OK);
    }

    private function getUserByEmail($email): ?User
    {
        return $this->entityManager->getRepository(User::class)->findOneBy(["email"=>$email]);
    }


}
