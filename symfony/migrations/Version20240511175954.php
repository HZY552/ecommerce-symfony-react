<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20240511175954 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE payment ADD city VARCHAR(255) DEFAULT NULL');
        $this->addSql('ALTER TABLE payment ADD phone VARCHAR(255) DEFAULT NULL');
        $this->addSql('ALTER TABLE payment ADD postal_code VARCHAR(255) DEFAULT NULL');
        $this->addSql('ALTER TABLE payment ADD line1 VARCHAR(255) DEFAULT NULL');
        $this->addSql('ALTER TABLE payment ADD country VARCHAR(255) DEFAULT NULL');
        $this->addSql('ALTER TABLE payment ADD payment_method_id VARCHAR(255) DEFAULT NULL');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE SCHEMA public');
        $this->addSql('ALTER TABLE payment DROP city');
        $this->addSql('ALTER TABLE payment DROP phone');
        $this->addSql('ALTER TABLE payment DROP postal_code');
        $this->addSql('ALTER TABLE payment DROP line1');
        $this->addSql('ALTER TABLE payment DROP country');
        $this->addSql('ALTER TABLE payment DROP payment_method_id');
    }
}
