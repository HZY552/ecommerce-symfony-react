FROM php:8.3-fpm

ENV DEBIAN_FRONTEND noninteractive

# Install required packages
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
    && docker-php-ext-install pdo pdo_mysql pgsql pdo_pgsql intl sodium \
    && rm -rf /var/lib/apt/lists/*

# Copy the application code
COPY . /var/www/html

# Set working directory
WORKDIR /var/www/html
