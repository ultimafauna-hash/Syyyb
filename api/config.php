<?php
/**
 * SYA CARRIÈRE ET MINE - Hostinger Backend Configuration
 * Modifier les paramètres ci-dessous avec vos accès MySQL Hostinger hPanel.
 */

define('DB_HOST', 'localhost');
define('DB_NAME', 'u123456789_sya_db'); // Nom de votre BDD Hostinger
define('DB_USER', 'u123456789_sya_user'); // Utilisateur MySQL Hostinger
define('DB_PASS', 'VotreMotDePasseMySQL2026!'); // Mot de passe MySQL

// Email de réception des notifications de devis et contact
define('NOTIFICATION_EMAIL', 'contact@syaminecarriere.com');
define('SITE_NAME', 'SYA CARRIÈRE ET MINE');

// Configuration SMTP / Emailing Hostinger
define('SMTP_FROM', 'noreply@syaminecarriere.com');
define('SMTP_FROM_NAME', 'SYA Carrière & Mine Website');

// Mot de passe administrateur par défaut (Haché avec password_hash)
define('ADMIN_DEFAULT_PASS', 'sya2026');

// En-têtes CORS pour les requêtes AJAX
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}
?>
