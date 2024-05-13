FROM php:8.3-fpm

# Environment variable to avoid interactive prompts during package installations
ENV DEBIAN_FRONTEND=noninteractive

USER root
# Install necessary packages and PHP extensions for PostgreSQL and Symfony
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
    postgresql-client \
    && docker-php-ext-install pdo pdo_mysql pgsql pdo_pgsql intl sodium \
    && rm -rf /var/lib/apt/lists/*

RUN apt-get update && apt-get install -y libpq-dev

RUN apt-get update && apt-get install -y \
        libicu-dev \
        && rm -rf /var/lib/apt/lists/*

RUN apt-get install -y postgresql-client

RUN docker-php-ext-install pdo_pgsql

RUN docker-php-ext-install intl

# Install Composer from the official image
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Copy your Symfony application code into the container
COPY . /var/www/html

# Set the working directory to the root of the Symfony application
WORKDIR /var/www/html

# Install PHP dependencies
RUN composer install --no-dev --optimize-autoloader

# Set proper permissions (adjust according to your application's structure)
RUN chown -R www-data:www-data /var/www/html/var /var/www/html/vendor \
    && chmod -R 775 /var/www/html/var /var/www/html/vendor

# Expose the port used by PHP-FPM
EXPOSE 9000

# Command to start PHP-FPM
CMD ["php-fpm"]
