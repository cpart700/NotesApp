<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');
header('Access-Control-Allow-Headers: Content-Type');

require_once '../config.php';

if (!isset($_GET['id']) || !is_numeric($_GET['id']) || !isset($_GET['user_id']) || !is_numeric($_GET['user_id'])) {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid note ID or user ID'
    ]);
    exit;
}

$id = (int)$_GET['id'];
$user_id = (int)$_GET['user_id'];

try {
    $stmt = $pdo->prepare("SELECT * FROM notes WHERE id = ? AND user_id = ?");
    $stmt->execute([$id, $user_id]);
    $note = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($note) {
        echo json_encode([
            'success' => true,
            'note' => $note
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Note not found or access denied'
        ]);
    }
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Database error: ' . $e->getMessage()
    ]);
}
?> 