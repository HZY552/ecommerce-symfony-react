<?php

namespace App\Entity;

use App\Repository\CommandeRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: CommandeRepository::class)]
class Commande
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\ManyToOne(inversedBy: 'commandes')]
    private ?User $user_id = null;

    #[ORM\Column(type: Types::DATE_MUTABLE)]
    private ?\DateTimeInterface $data_created = null;

    /**
     * @var Collection<int, Product>
     */
    #[ORM\ManyToMany(targetEntity: Product::class, inversedBy: 'commandes')]
    private Collection $list_product;

    #[ORM\Column]
    private ?bool $delete_commande = null;

    #[ORM\Column(length: 255, nullable: true)]
    private ?string $products_qte = null;

    public function __construct()
    {
        $this->list_product = new ArrayCollection();
    }

    public function __toString(): string
    {
        return $this->getUserId()->getFirstname() . ' ' . $this->getUserId()->getLastname();
    }

    public function getId(): ?int
    {
        return $this->id;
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

    public function getDataCreated(): ?\DateTimeInterface
    {
        return $this->data_created;
    }

    public function setDataCreated(\DateTimeInterface $data_created): static
    {
        $this->data_created = $data_created;

        return $this;
    }

    /**
     * @return Collection<int, Product>
     */
    public function getListProduct(): Collection
    {
        return $this->list_product;
    }

    public function addListProduct(Product $listProduct): static
    {
        if (!$this->list_product->contains($listProduct)) {
            $this->list_product->add($listProduct);
        }

        return $this;
    }

    public function removeListProduct(Product $listProduct): static
    {
        $this->list_product->removeElement($listProduct);

        return $this;
    }

    public function isDeleteCommande(): ?bool
    {
        return $this->delete_commande;
    }

    public function setDeleteCommande(bool $delete_commande): static
    {
        $this->delete_commande = $delete_commande;

        return $this;
    }

    public function getProductsQte(): ?string
    {
        return $this->products_qte;
    }

    public function setProductsQte(?string $products_qte): static
    {
        $this->products_qte = $products_qte;

        return $this;
    }
}
