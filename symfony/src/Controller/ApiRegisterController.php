<?php

namespace App\Controller;

use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Annotation\Route;

class ApiRegisterController extends AbstractController
{   

    private $entityManager;
    private $userPasswordHasher;
    public function __construct(EntityManagerInterface $entityManager,UserPasswordHasherInterface $userPasswordHasher)
    {
        $this->entityManager = $entityManager;
        $this->userPasswordHasher = $userPasswordHasher;
    }

    #[Route('/api/register', name: 'api_register')]
    public function index(Request $request): JsonResponse
    {   
        $post_data = $request->getContent();
        $data = json_decode($post_data,true);
        $email = $data["email"];
        $password = $data["password"];
        $first_name = $data["firstname"];
        $last_name = $data["lastname"];
        $phone = $data["phone"];
        $address = $data["address"];
        
        $isUserExists = $this->check_user($email);
        $role = ["ROLE_USER"];

        if (!$isUserExists){
            if (filter_var($email,FILTER_VALIDATE_EMAIL)){
                $user = new User();
                $user->setEmail($email);
                $user->setPassword(
                $this->userPasswordHasher->hashPassword(
                        $user,
                        $password
                    )
                );

                $user->setFirstName($first_name);
                $user->setLastName($last_name);
                $user->setPhone($phone);
                $user->setAddress($address);
                    
                $user->setRoles($role);
                $this->entityManager->persist($user);
                $this->entityManager->flush();

                $data = [
                    "message" => "success",
                    "user_email" => $email
                ];


                $res = new JsonResponse($data);
                $res->setStatusCode(200);
            }else{
                $res = $this->error_message(["message" => "Error email format !"],400);
            }
        }else{
            $res = $this->error_message(["message" => "User Exist !"],400);
        }

        return $res;
    }

    private function check_user($email):bool
    {
        $user = $this->entityManager->getRepository(User::class)->findBy(["email"=>$email]);

        return !empty($user);
    }

    private function error_message($error_message,$http_code):JsonResponse
    {
        $res = new JsonResponse($error_message);
        $res->setStatusCode($http_code);
        return $res;
    }
}
