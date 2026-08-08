<?php
require_once __DIR__ . '/config.php';

function getDbConnection() {
    static $pdo = null;
    if ($pdo !== null) {
        return $pdo;
    }

    try {
        $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4";
        $pdo = new PDO($dsn, DB_USER, DB_PASS, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
        
        // Auto-bootstrap tables if they don't exist
        bootstrapTables($pdo);
        
        return $pdo;
    } catch (PDOException $e) {
        // Mode dégradé si la base BDD n'est pas encore configurée sur Hostinger
        return null;
    }
}

function bootstrapTables($pdo) {
    // 1. Table Demandes de Devis
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS sya_quotes (
            id VARCHAR(64) PRIMARY KEY,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            client_name VARCHAR(150) NOT NULL,
            phone VARCHAR(50) NOT NULL,
            email VARCHAR(150),
            project_type VARCHAR(100),
            material VARCHAR(100) NOT NULL,
            quantity FLOAT NOT NULL,
            unit VARCHAR(20) DEFAULT 'Tonnes',
            delivery_mode VARCHAR(100) NOT NULL,
            delivery_zone VARCHAR(150) NOT NULL,
            address TEXT,
            estimated_material FLOAT DEFAULT 0,
            estimated_transport FLOAT DEFAULT 0,
            estimated_total FLOAT DEFAULT 0,
            status VARCHAR(50) DEFAULT 'Nouveau',
            notes TEXT
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    ");

    // 2. Table Messages de Contact
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS sya_messages (
            id VARCHAR(64) PRIMARY KEY,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            sender_name VARCHAR(150) NOT NULL,
            email VARCHAR(150) NOT NULL,
            phone VARCHAR(50),
            subject VARCHAR(200),
            message TEXT NOT NULL,
            attachment_url TEXT,
            status VARCHAR(50) DEFAULT 'Non lu'
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    ");

    // 3. Table Contenu Dynamique CMS
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS sya_cms_data (
            section_key VARCHAR(50) PRIMARY KEY,
            data_json LONGTEXT NOT NULL,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    ");

    // 4. Table Utilisateurs Administrateurs
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS sya_admins (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(50) UNIQUE NOT NULL,
            password_hash VARCHAR(255) NOT NULL,
            role VARCHAR(50) DEFAULT 'admin',
            last_login DATETIME
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    ");
}
?>
