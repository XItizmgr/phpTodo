<?php

session_start();

require_once __DIR__ . '/../database/config.php';

if (isset($_POST['login'])) {

    $email = trim($_POST['email'] ?? "");
    $password = $_POST['password'] ?? "";
    if (empty($email) || empty($password)) {
        $_SESSION['alerts'][] = [
            'type' => 'error',
            'message' => 'Email and password are required.'
        ];
        $_SESSION['active-form'] = 'login';

    } else {
        $query = $connection->prepare(
            "SELECT username,id, password FROM users WHERE email = ?"
        );
        $query->bind_param('s', $email);
        $query->execute();
        $result = $query->get_result();
        $user = $result->fetch_assoc();
        if ($user && password_verify($password, $user['password'])) {
            session_regenerate_id(true);
            $_SESSION['name'] = $user['username'];
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['alerts'][] = [
                'type' => 'success',
                'message' => 'Login successful!'
            ];

        } else {
            $_SESSION['alerts'][] = [
                'type' => 'error',
                'message' => 'Incorrect email or password.'
            ];
            $_SESSION['active-form'] = 'login';
        }
        $query->close();
    }
    header("Location: /PhpTodo/index.php");
    exit();

} else {
    header("Location: /PhpTodo/index.php");
    exit();
}

?>