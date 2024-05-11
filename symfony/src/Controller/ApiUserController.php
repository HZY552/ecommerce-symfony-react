<?php

namespace App\Controller;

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
use App\Entity\User;

class ApiUserController extends AbstractController
{
    private $entityManager;

    public function __construct(EntityManagerInterface $entityManager)
    {
        $this->entityManager = $entityManager;
    }

    #[Route('/api/user/{user_email}', name: 'app_api_user', methods: ['GET'])]
    public function get_user(Request $request,$user_email): JsonResponse
    {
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
}
