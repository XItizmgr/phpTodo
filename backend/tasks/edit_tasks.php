<?php
session_start();
require_once __DIR__ . '/../database/config.php';
header('Content-Type: application/json');

if (!isset($_SESSION['user_id'])) {
    echo json_encode([
        'success' => false,
        'message' => 'Please log in first.'
    ]);
    exit;
}
$id = $_POST['id'] ?? '';
$title = trim($_POST['title'] ?? '');
if (!is_numeric($id) || $id <= 0) {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid task ID.'
    ]);
    exit;
}
if ($title === '') {
    echo json_encode([
        'success' => false,
        'message' => 'Task title cannot be empty.'
    ]);
    exit;
}
$user_id = $_SESSION['user_id'];
$query = $connection->prepare(
    "UPDATE tasks
     SET title = ?
     WHERE id = ? AND user_id = ? AND is_complete = 0"
);
$query->bind_param("sii", $title, $id, $user_id);
if ($query->execute() && $query->affected_rows > 0) {
    echo json_encode([
        'success' => true,
        'message' => 'Task updated successfully.'
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Task could not be updated. It may be completed or unavailable.'
    ]);
}
$query->close();
$connection->close();
?>