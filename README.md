# E-commerce – Symfony & React

Boutique en ligne réalisée en équipe à Epitech (avril – mai 2024) : catalogue, panier, commande, paiement et facturation.

## Stack

- **API** : PHP, Symfony 7, Doctrine, authentification JWT (LexikJWT), paiement Stripe (`stripe-php`)
- **Front** : React + TypeScript (context API, routes protégées)
- **Infra** : Docker / docker-compose, PHP-FPM

## Fonctionnalités

- Catalogue par catégories, sous-catégories et marques
- Inscription, connexion, profil utilisateur
- Commande et paiement Stripe, page de confirmation
- Factures consultables et export PDF

## Ma contribution (Zeyu HOU)

Environ la moitié des commits (39 / 79), dont :

- **Paiement** : service Stripe côté Symfony (`StripePaymentService`), contrôleurs de paiement et de commande, entités Commande / Facture / Payment
- **Authentification** : API de connexion et d'inscription, routes protégées côté React
- **Front React** : l'essentiel des pages et composants (accueil, catalogue, profil, commandes, paiement, factures avec export PDF), gestion d'état via context
- **Docker** : Dockerfiles et docker-compose (Symfony, PHP-FPM, front)

---

## Notes d'origine

## Getting Started

Run In Next folder

```bash
npm install #npm install -g npm@10.5.2 or npm install -g npm@latest
npm update
npm run build
```

Run In Syfmony folder

```bash
symfony server:ca:install
composer install
composer update
php bin/console cache:clear

```

## Run Docker 

```bash
docker-compose up --build
```

Run on Docker Desktop in postgre_sql terminal to verify table

```bash
psql -d dev_600 -U user_dev
\c dev_600
```


## Delete Docker

```bash
docker-compose down 
```