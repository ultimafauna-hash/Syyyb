<?php
header('Content-Type: application/json');
require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'];
$pdo = getDbConnection();

// POST: Soumission d'une nouvelle demande de devis
if ($method === 'POST') {
    $raw = file_get_contents('php://input');
    $input = json_decode($raw, true) ?? $_POST;

    if (empty($input['client_name']) || empty($input['phone']) || empty($input['material'])) {
        http_response_code(400);
        echo json_encode(['status' => 'error', 'message' => 'Nom, téléphone et matériau requis.']);
        exit;
    }

    $quoteId = 'dev_' . time() . '_' . rand(100, 999);
    $clientName = trim($input['client_name']);
    $phone = trim($input['phone']);
    $email = trim($input['email'] ?? '');
    $projectType = trim($input['project_type'] ?? 'BTP General');
    $material = trim($input['material']);
    $quantity = floatval($input['quantity'] ?? 1);
    $unit = trim($input['unit'] ?? 'Tonnes');
    $deliveryMode = trim($input['delivery_mode'] ?? 'Livraison SYA');
    $deliveryZone = trim($input['delivery_zone'] ?? 'Bobo-Dioulasso');
    $address = trim($input['address'] ?? '');
    $estMat = floatval($input['estimated_material'] ?? 0);
    $estTrans = floatval($input['estimated_transport'] ?? 0);
    $estTotal = floatval($input['estimated_total'] ?? 0);

    // BDD enregistrement si disponible
    if ($pdo) {
        $stmt = $pdo->prepare("
            INSERT INTO sya_quotes 
            (id, client_name, phone, email, project_type, material, quantity, unit, delivery_mode, delivery_zone, address, estimated_material, estimated_transport, estimated_total, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Nouveau')
        ");
        $stmt->execute([
            $quoteId, $clientName, $phone, $email, $projectType, $material, $quantity, $unit, $deliveryMode, $deliveryZone, $address, $estMat, $estTrans, $estTotal
        ]);
    }

    // Email de notification automatique vers la direction commerciale
    $to = NOTIFICATION_EMAIL;
    $subject = "🏗️ NOUVELLE DEMANDE DE DEVIS - SYA CARRIÈRE (" . $material . ")";
    $body = "Une nouvelle demande de devis a été soumise sur le site web :\n\n" .
            "RÉFÉRENCE DEVIS : " . $quoteId . "\n" .
            "CLIENT : " . $clientName . "\n" .
            "TÉLÉPHONE : " . $phone . "\n" .
            "EMAIL : " . ($email ?: 'Non renseigné') . "\n\n" .
            "--- DÉTAILS DE LA COMMANDE ---\n" .
            "MATÉRIAU : " . $material . "\n" .
            "QUANTITÉ : " . $quantity . " " . $unit . "\n" .
            "MODE DE LIVRAISON : " . $deliveryMode . "\n" .
            "ZONE / CHANTIER : " . $deliveryZone . " (" . $address . ")\n" .
            "TYPE DE CHANTIER : " . $projectType . "\n\n" .
            "--- ESTIMATION EN INDICATIF ---\n" .
            "Matériaux : " . number_format($estMat, 0, ',', ' ') . " FCFA\n" .
            "Transport : " . number_format($estTrans, 0, ',', ' ') . " FCFA\n" .
            "TOTAL ESTIMÉ : " . number_format($estTotal, 0, ',', ' ') . " FCFA\n\n" .
            "Accédez au panneau d'administration pour traiter ce devis : https://" . $_SERVER['HTTP_HOST'] . "/pages/admin.html";

    $headers = "From: " . SMTP_FROM . "\r\n" .
               "Reply-To: " . ($email ?: SMTP_FROM) . "\r\n" .
               "X-Mailer: PHP/" . phpversion();

    @mail($to, $subject, $body, $headers);

    echo json_encode([
        'status' => 'success',
        'message' => 'Demande de devis enregistrée et transmise avec succès !',
        'quote_id' => $quoteId,
        'estimated_total' => $estTotal
    ]);
    exit;
}

// GET: Récupération des devis pour le panneau administrateur
if ($method === 'GET') {
    if ($pdo) {
        $stmt = $pdo->query("SELECT * FROM sya_quotes ORDER BY created_at DESC");
        $quotes = $stmt->fetchAll();
        echo json_encode(['status' => 'success', 'data' => $quotes]);
    } else {
        echo json_encode(['status' => 'success', 'data' => []]);
    }
    exit;
}

// PUT / PATCH: Mise à jour du statut d'un devis
if ($method === 'PUT' || $method === 'PATCH') {
    $raw = file_get_contents('php://input');
    $input = json_decode($raw, true);

    if ($pdo && !empty($input['id']) && !empty($input['status'])) {
        $stmt = $pdo->prepare("UPDATE sya_quotes SET status = ?, notes = ? WHERE id = ?");
        $stmt->execute([$input['status'], $input['notes'] ?? '', $input['id']]);
        echo json_encode(['status' => 'success', 'message' => 'Statut mis à jour']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Paramètres manquants']);
    }
    exit;
}
?>
