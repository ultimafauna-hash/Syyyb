-- ==========================================================================
-- SYA CARRIÈRE ET MINE - BASE DE DONNÉES MYSQL POUR HOSTINGER
-- ==========================================================================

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

CREATE TABLE IF NOT EXISTS sya_cms_data (
    section_key VARCHAR(50) PRIMARY KEY,
    data_json LONGTEXT NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS sya_admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'admin',
    last_login DATETIME
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Compte Administrateur par défaut (mot de passe: sya2026)
INSERT INTO sya_admins (username, password_hash, role)
VALUES ('admin', '$2y$10$E.s9h4dOQ1n6eYd/u5I73uH/gK0KzV4X4C9bB3kK2i.NqA8j9tWSm', 'admin')
ON DUPLICATE KEY UPDATE username=username;
