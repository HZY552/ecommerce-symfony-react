FROM php:8.2-apache

RUN apt-get update && apt-get install -y \
    libicu-dev git unzip libpq-dev libsodium-dev iproute2 openssl ufw sudo \
    && docker-php-ext-install pdo pdo_mysql pgsql pdo_pgsql intl sodium \
    && a2enmod rewrite

RUN useradd -m symfony_user
USER symfony_user

WORKDIR /var/www/html

COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

COPY --chown=symfony_user:symfony_user . .

RUN composer install
USER root

ENV APACHE_DOCUMENT_ROOT /var/www/html/public

RUN chown -R www-data:www-data ${APACHE_DOCUMENT_ROOT}

RUN echo "ServerName localhost" >> /etc/apache2/apache2.conf

RUN echo 'PassEnv APACHE_DOCUMENT_ROOT' >> /etc/apache2/conf-available/passenv.conf
RUN a2enconf passenv

RUN sed -ri -e "s!${APACHE_DOCUMENT_ROOT}!/var/www/html/public!g" /etc/apache2/sites-available/*.conf \
    && sed -ri -e "s!${APACHE_DOCUMENT_ROOT}!/var/www/html/public!g" /etc/apache2/apache2.conf /etc/apache2/conf-available/*.conf

RUN echo "<VirtualHost *:80>" > /etc/apache2/sites-available/000-default.conf \
    && echo "    ServerName localhost" >> /etc/apache2/sites-available/000-default.conf \
    && echo "    DocumentRoot /var/www/html/public" >> /etc/apache2/sites-available/000-default.conf \
    && echo "    <Directory /var/www/html/public>" >> /etc/apache2/sites-available/000-default.conf \
    && echo "        Options Indexes FollowSymLinks" >> /etc/apache2/sites-available/000-default.conf \
    && echo "        AllowOverride All" >> /etc/apache2/sites-available/000-default.conf \
    && echo "        Require all granted" >> /etc/apache2/sites-available/000-default.conf \
    && echo "    </Directory>" >> /etc/apache2/sites-available/000-default.conf \
    && echo "</VirtualHost>" >> /etc/apache2/sites-available/000-default.conf

RUN a2ensite 000-default

CMD ["apache2ctl", "-D", "FOREGROUND"]
