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