<?php
header('Content-Type: application/json');
require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'];
$pdo = getDbConnection();

if ($method === 'POST') {
    $senderName = trim($_POST['name'] ?? $_POST['nom'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $phone = trim($_POST['phone'] ?? $_POST['telephone'] ?? '');
    $subject = trim($_POST['subject'] ?? $_POST['sujet'] ?? 'Demande d\'information');
    $message = trim($_POST['message'] ?? '');

    // Si envoyé en JSON pur
    if (empty($senderName) && empty($message)) {
        $raw = file_get_contents('php://input');
        $json = json_decode($raw, true);
        if ($json) {
            $senderName = trim($json['name'] ?? '');
            $email = trim($json['email'] ?? '');
            $phone = trim($json['phone'] ?? '');
            $subject = trim($json['subject'] ?? 'Message site web');
            $message = trim($json['message'] ?? '');
        }
    }

    if (empty($senderName) || empty($message)) {
        http_response_code(400);
        echo json_encode(['status' => 'error', 'message' => 'Veuillez remplir votre nom et votre message.']);
        exit;
    }

    $msgId = 'msg_' . time() . '_' . rand(100, 999);
    $attachmentUrl = null;

    // Gestion du fichier joint si présent
    if (!empty($_FILES['attachment']) && $_FILES['attachment']['error'] === UPLOAD_ERR_OK) {
        $uploadDir = __DIR__ . '/../uploads/';
        if (!is_dir($uploadDir)) {
            @mkdir($uploadDir, 0755, true);
        }
        $fileName = time() . '_' . preg_replace("/[^a-zA-Z0-9\._-]/", "", basename($_FILES['attachment']['name']));
        $targetFile = $uploadDir . $fileName;
        if (move_uploaded_file($_FILES['attachment']['tmp_name'], $targetFile)) {
            $attachmentUrl = 'uploads/' . $fileName;
        }
    }

    // Sauvegarde BDD
    if ($pdo) {
        $stmt = $pdo->prepare("
            INSERT INTO sya_messages (id, sender_name, email, phone, subject, message, attachment_url, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, 'Non lu')
        ");
        $stmt->execute([$msgId, $senderName, $email, $phone, $subject, $message, $attachmentUrl]);
    }

    // Email de notification
    $to = NOTIFICATION_EMAIL;
    $emailSubject = "📩 MESSAGE SYA CARRIÈRE : " . $subject;
    $body = "Nouveau message de contact de la part de :\n\n" .
            "NOM : " . $senderName . "\n" .
            "EMAIL : " . ($email ?: 'Non renseigné') . "\n" .
            "TÉLÉPHONE : " . ($phone ?: 'Non renseigné') . "\n" .
            "SUJET : " . $subject . "\n\n" .
            "--- MESSAGE ---\n" . $message . "\n\n" .
            ($attachmentUrl ? "PIÈCE JOINTE : https://" . $_SERVER['HTTP_HOST'] . "/" . $attachmentUrl . "\n\n" : "") .
            "Administrer : https://" . $_SERVER['HTTP_HOST'] . "/pages/admin.html";

    $headers = "From: " . SMTP_FROM . "\r\n" .
               "Reply-To: " . ($email ?: SMTP_FROM) . "\r\n";

    @mail($to, $emailSubject, $body, $headers);

    echo json_encode([
        'status' => 'success',
        'message' => 'Votre message a été transmis avec succès à l\'équipe de SYA CARRIÈRE !',
        'msg_id' => $msgId
    ]);
    exit;
}

if ($method === 'GET') {
    if ($pdo) {
        $stmt = $pdo->query("SELECT * FROM sya_messages ORDER BY created_at DESC");
        $messages = $stmt->fetchAll();
        echo json_encode(['status' => 'success', 'data' => $messages]);
    } else {
        echo json_encode(['status' => 'success', 'data' => []]);
    }
    exit;
}
?>
