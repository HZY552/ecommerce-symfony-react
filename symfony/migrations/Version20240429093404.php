<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20240429093404 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE commande ADD delete_commande BOOLEAN NOT NULL');
        $this->addSql('ALTER TABLE facture ADD delete_facture BOOLEAN NOT NULL');
        $this->addSql('ALTER TABLE payment ADD delete_payment BOOLEAN NOT NULL');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE SCHEMA public');
        $this->addSql('ALTER TABLE commande DROP delete_commande');
        $this->addSql('ALTER TABLE payment DROP delete_payment');
        $this->addSql('ALTER TABLE facture DROP delete_facture');
    }
}
