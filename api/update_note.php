<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid request method'
    ]);
    exit;
}

$id = (int)($_POST['id'] ?? 0);
$user_id = (int)($_POST['user_id'] ?? 0);
$title = trim($_POST['title'] ?? '');
$content = trim($_POST['content'] ?? '');

if ($id <= 0 || $user_id <= 0) {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid note ID or user ID'
    ]);
    exit;
}

if (empty($title)) {
    echo json_encode([
        'success' => false,
        'message' => 'Title is required'
    ]);
    exit;
}

try {
    // First check if the note exists and belongs to the user
    $checkStmt = $pdo->prepare("SELECT id FROM notes WHERE id = ? AND user_id = ?");
    $checkStmt->execute([$id, $user_id]);
    
    if (!$checkStmt->fetch()) {
        echo json_encode([
            'success' => false,
            'message' => 'Note not found or access denied'
        ]);
        exit;
    }
    
    // Update the note
    $stmt = $pdo->prepare("UPDATE notes SET title = ?, content = ? WHERE id = ? AND user_id = ?");
    $stmt->execute([$title, $content, $id, $user_id]);
    
    echo json_encode([
        'success' => true,
        'message' => 'Note updated successfully'
    ]);
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Database error: ' . $e->getMessage()
    ]);
}
?> 