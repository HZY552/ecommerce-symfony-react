<?php

namespace App\Controller\Admin;

use App\Entity\Product;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractCrudController;
use EasyCorp\Bundle\EasyAdminBundle\Field\AssociationField;
use EasyCorp\Bundle\EasyAdminBundle\Field\BooleanField;
use EasyCorp\Bundle\EasyAdminBundle\Field\IdField;
use EasyCorp\Bundle\EasyAdminBundle\Field\ImageField;
use EasyCorp\Bundle\EasyAdminBundle\Field\IntegerField;
use EasyCorp\Bundle\EasyAdminBundle\Field\TextEditorField;
use EasyCorp\Bundle\EasyAdminBundle\Field\TextField;

class ProductCrudController extends AbstractCrudController
{
    public static function getEntityFqcn(): string
    {
        return Product::class;
    }


    public function configureFields(string $pageName): iterable
    {
        return [
            IdField::new('id')->onlyOnIndex(),
            TextField::new('name'),
            BooleanField::new('show_product'),
            TextField::new('price'),
            IntegerField::new('stock'),
            AssociationField::new('subcategory'),
            AssociationField::new('marque'),
            TextEditorField::new('discription'),
            ImageField::new("image1","Image 1")
                ->setUploadDir('public/product_images/')
                ->setBasePath('/product_images')
                ->setUploadedFileNamePattern('[slug]-[timestamp].[extension]'),
            ImageField::new("image2","Image 2")
                ->setUploadDir('public/product_images/')
                ->setBasePath('/product_images')
                ->setUploadedFileNamePattern('[slug]-[timestamp].[extension]'),
            ImageField::new("image3","Image 3")
                ->setUploadDir('public/product_images/')
                ->setBasePath('/product_images')
                ->setUploadedFileNamePattern('[slug]-[timestamp].[extension]'),
            ImageField::new("image4","Image 4")
                ->setUploadDir('public/product_images/')
                ->setBasePath('/product_images')
                ->setUploadedFileNamePattern('[slug]-[timestamp].[extension]'),
        ];
    }
}
