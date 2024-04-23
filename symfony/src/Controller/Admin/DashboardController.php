<?php

namespace App\Controller\Admin;

use App\Entity\Category;
use App\Entity\Commande;
use App\Entity\Contact;
use App\Entity\Facture;
use App\Entity\Marque;
use App\Entity\Payment;
use App\Entity\Product;
use App\Entity\ProductType;
use App\Entity\Subcategories;
use App\Entity\User;
use EasyCorp\Bundle\EasyAdminBundle\Config\Dashboard;
use EasyCorp\Bundle\EasyAdminBundle\Config\MenuItem;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractDashboardController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class DashboardController extends AbstractDashboardController
{
    #[Route('/admin', name: 'admin')]
    public function index(): Response
    {
        return $this->render('admin/dashboard.html.twig');
    }

    public function configureDashboard(): Dashboard
    {
        return Dashboard::new()
            ->setTitle('Symfony');
    }

    public function configureMenuItems(): iterable
    {
        return[
            MenuItem::linkToDashboard('Dashboard', 'fa fa-home'),

            MenuItem::subMenu('User', 'fas fa-cogs')->setSubItems([
                MenuItem::linkToCrud('User', 'fas fa-microchip', User::class)
            ]),

            MenuItem::subMenu('Category', 'fas fa-cogs')->setSubItems([
                MenuItem::linkToCrud('Category', 'fas fa-microchip', Category::class),
                MenuItem::linkToCrud('Sous Category', 'fas fa-microchip', Subcategories::class),
            ]),

            MenuItem::subMenu('Product', 'fas fa-cogs')->setSubItems([
                MenuItem::linkToCrud('Marque', 'fas fa-microchip', Marque::class),
                MenuItem::linkToCrud('Product', 'fas fa-microchip', Product::class),
            ]),

            MenuItem::subMenu('Contact', 'fas fa-cogs')->setSubItems([
                MenuItem::linkToCrud('Contact', 'fas fa-microchip', Contact::class),
            ]),

            MenuItem::subMenu('Commands', 'fas fa-cogs')->setSubItems([
                MenuItem::linkToCrud('Commands', 'fas fa-microchip', Commande::class),
                MenuItem::linkToCrud('Payment', 'fas fa-microchip', Payment::class),
                MenuItem::linkToCrud('Facture', 'fas fa-microchip', Facture::class),
            ]),

        ];
    }
}
