<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20240429093313 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE commande DROP is_delete');
        $this->addSql('ALTER TABLE facture DROP is_delete');
        $this->addSql('ALTER TABLE payment DROP is_delete');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE SCHEMA public');
        $this->addSql('ALTER TABLE payment ADD is_delete BOOLEAN NOT NULL');
        $this->addSql('ALTER TABLE commande ADD is_delete BOOLEAN NOT NULL');
        $this->addSql('ALTER TABLE facture ADD is_delete BOOLEAN NOT NULL');
    }
}
