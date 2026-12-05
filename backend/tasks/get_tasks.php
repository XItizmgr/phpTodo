<?php
session_start();
require_once __DIR__ . '/../database/config.php';
header('Content-Type: application/json');
if (!isset($_SESSION['user_id'])) {
    echo json_encode([]);
    exit;
}

$user_id = $_SESSION['user_id'];
$query = $connection->prepare(
    "SELECT id,task,title,description,is_complete,created_at FROM tasks WHERE user_id = ? ORDER BY create_id DESC"
);

$query->bind_result('i', $user_id);
$query->execute();

$result = $query->get_result();

$tasks_row = $result->fetch_all(MYSQL_ASSOC);

echo json_encode($tasks);
$query->close();
$connection->close();

?>