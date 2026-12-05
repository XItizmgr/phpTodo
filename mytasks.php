<?php
session_start();


?>


<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Tasks</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <nav-bar username="<?= htmlspecialchars($_SESSION['name'] ?? '') ?>"></nav-bar>
    <task-page></task-page>
    <script type="module" src="public/components/navbar/navbar.js"></script>
    <script type="module" src="public/components/tasks/tasks.js"></script>
    
</body>
</html>~