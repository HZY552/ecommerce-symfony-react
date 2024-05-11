<?php

namespace App\Entity;

use App\Repository\FactureRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: FactureRepository::class)]
class Facture
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\OneToOne(cascade: ['persist', 'remove'])]
    private ?Payment $payment_id = null;

    #[ORM\ManyToOne(inversedBy: 'factures')]
    private ?User $user_id = null;

    #[ORM\Column(type: Types::DECIMAL, precision: 10, scale: 2)]
    private ?string $price_total = null;

    #[ORM\Column]
    private ?bool $delete_facture = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getPaymentId(): ?Payment
    {
        return $this->payment_id;
    }

    public function __toString(): string
    {
        return $this->payment_id->getPaymentMethodId();
    }

    public function setPaymentId(?Payment $payment_id): static
    {
        $this->payment_id = $payment_id;

        return $this;
    }

    public function getUserId(): ?User
    {
        return $this->user_id;
    }

    public function setUserId(?User $user_id): static
    {
        $this->user_id = $user_id;

        return $this;
    }

    public function getPriceTotal(): ?string
    {
        return $this->price_total;
    }

    public function setPriceTotal(string $price_total): static
    {
        $this->price_total = $price_total;

        return $this;
    }

    public function isDeleteFacture(): ?bool
    {
        return $this->delete_facture;
    }

    public function setDeleteFacture(bool $delete_facture): static
    {
        $this->delete_facture = $delete_facture;

        return $this;
    }
}
