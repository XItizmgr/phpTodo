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
if (!is_numeric($id) || $id <= 0) {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid task ID.'
    ]);
    exit;
}
$user_id = $_SESSION['user_id'];
$query = $connection->prepare(
    "UPDATE tasks
     SET is_complete = NOT is_complete
     WHERE id = ? AND user_id = ?"
);
$query->bind_param("ii", $id, $user_id);
if ($query->execute() && $query->affected_rows > 0) {
    echo json_encode([
        'success' => true,
        'message' => 'Task status updated.'
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Could not update task.'
    ]);
}
$query->close();
$connection->close();
?>