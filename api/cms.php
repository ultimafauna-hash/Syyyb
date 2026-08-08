<?php
header('Content-Type: application/json');
require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'];
$pdo = getDbConnection();

// GET: Lecture des données CMS depuis MySQL ou fallback
if ($method === 'GET') {
    $sectionKey = $_GET['key'] ?? 'full_cms';
    if ($pdo) {
        $stmt = $pdo->prepare("SELECT data_json FROM sya_cms_data WHERE section_key = ?");
        $stmt->execute([$sectionKey]);
        $row = $stmt->fetch();
        if ($row) {
            echo json_encode(['status' => 'success', 'data' => json_decode($row['data_json'], true)]);
            exit;
        }
    }
    echo json_encode(['status' => 'notFound', 'data' => null]);
    exit;
}

// POST: Enregistrement du contenu CMS dans la BDD MySQL
if ($method === 'POST') {
    $raw = file_get_contents('php://input');
    $input = json_decode($raw, true);

    if ($pdo && !empty($input['data'])) {
        $sectionKey = $input['key'] ?? 'full_cms';
        $jsonStr = json_encode($input['data']);

        $stmt = $pdo->prepare("
            INSERT INTO sya_cms_data (section_key, data_json)
            VALUES (?, ?)
            ON DUPLICATE KEY UPDATE data_json = VALUES(data_json)
        ");
        $stmt->execute([$sectionKey, $jsonStr]);

        echo json_encode(['status' => 'success', 'message' => 'Données CMS enregistrées sur MySQL Hostinger']);
    } else {
        echo json_encode(['status' => 'localOnly', 'message' => 'Base de données non configurée ou données invalides']);
    }
    exit;
}
?>
