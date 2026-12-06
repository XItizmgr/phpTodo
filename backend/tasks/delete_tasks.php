<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);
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
    "DELETE FROM tasks WHERE id = ? AND user_id = ?"
);

$query->bind_param("ii", $id, $user_id);
if ($query->execute() && $query->affected_rows > 0) {
    echo json_encode([
        'success' => true,
        'message' => 'Task deleted successfully.'
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Task could not be deleted.'
    ]);
}
$query->close();
$connection->close();
?>