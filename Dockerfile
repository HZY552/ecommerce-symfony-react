FROM php:8.2-apache

# Install system dependencies and enable required PHP extensions
RUN apt-get update && apt-get install -y \
    libicu-dev \
    git \
    unzip \
    libpq-dev \
    libsodium-dev \
    iproute2 \
    openssl \
    ufw \
    sudo \
    && docker-php-ext-install pdo pdo_mysql pdo_pgsql pgsql intl sodium \
    && a2enmod rewrite proxy_fcgi setenvif

# Create a new user for Symfony
RUN useradd -m symfony_user

# Set the working directory
WORKDIR /var/www/html

# Copy Composer binary from the official Composer image
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Copy application code to the working directory
COPY --chown=symfony_user:symfony_user ./symfony /var/www/html

# Switch to the symfony_user and install dependencies using Composer
USER symfony_user
RUN composer install
RUN composer update

# Switch back to the root user for further configuration
USER root

# Set the document root for Apache
ENV APACHE_DOCUMENT_ROOT /var/www/html/public

# Adjust Apache configuration files
RUN sed -ri -e "s!/var/www/html!${APACHE_DOCUMENT_ROOT}!g" /etc/apache2/sites-available/*.conf

# Configure Apache VirtualHost
RUN echo "<VirtualHost *:80>" > /etc/apache2/sites-available/000-default.conf \
    && echo "    ServerName localhost" >> /etc/apache2/sites-available/000-default.conf \
    && echo "    DocumentRoot ${APACHE_DOCUMENT_ROOT}" >> /etc/apache2/sites-available/000-default.conf \
    && echo "    <Directory ${APACHE_DOCUMENT_ROOT}>" >> /etc/apache2/sites-available/000-default.conf \
    && echo "        Options Indexes FollowSymLinks" >> /etc/apache2/sites-available/000-default.conf \
    && echo "        AllowOverride All" >> /etc/apache2/sites-available/000-default.conf \
    && echo "        Require all granted" >> /etc/apache2/sites-available/000-default.conf \
    && echo "    </Directory>" >> /etc/apache2/sites-available/000-default.conf \
    && echo "    <FilesMatch \.php$>" >> /etc/apache2/sites-available/000-default.conf \
    && echo "        SetHandler \"proxy:fcgi://php-fpm:9000\"" >> /etc/apache2/sites-available/000-default.conf \
    && echo "    </FilesMatch>" >> /etc/apache2/sites-available/000-default.conf \
    && echo "</VirtualHost>" >> /etc/apache2/sites-available/000-default.conf

# Enable the configured site and required modules
RUN a2ensite 000-default

# Run Apache in the foreground
CMD ["apache2ctl", "-D", "FOREGROUND"]
