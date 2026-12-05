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
$title = trim($_POST['title'] ?? '');
if ($title === '') {
    echo json_encode([
        'success' => false,
        'message' => 'Task title cannot be empty.'
    ]);
    exit;
}
$user_id = $_SESSION['user_id'];
$query = $connection->prepare(
    "INSERT INTO tasks (user_id, title) VALUES (?, ?)"
);
$query->bind_param("is", $user_id, $title);
if ($query->execute()) {
    echo json_encode([
        'success' => true,
        'message' => 'Task added successfully.'
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Could not add task.'
    ]);
}

$query->close();
$connection->close();
?>