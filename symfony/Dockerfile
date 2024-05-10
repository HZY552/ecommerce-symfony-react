FROM php:8.2-apache

RUN apt-get update && apt-get install -y libicu-dev git unzip libpq-dev libsodium-dev iproute2 openssl ufw sudo && docker-php-ext-install pdo pdo_mysql pgsql pdo_pgsql intl sodium && a2enmod rewrite

RUN useradd -m myuser
USER myuser

WORKDIR /var/www/html

COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

COPY --chown=myuser:myuser . .

RUN composer install
USER root

ENV APACHE_DOCUMENT_ROOT /var/www/html/public
RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/sites-available/*.conf
RUN sed -ri -e 's!/var/www/!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/apache2.conf /etc/apache2/conf-available/*.conf
