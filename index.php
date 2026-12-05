<?php
session_start();


?>
<!doctype html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Todo</title>
  <link rel="stylesheet" href="style.css" />
</head>

<body>
  <nav-bar username="<?= htmlspecialchars($_SESSION['name'] ?? '') ?>"></nav-bar>
  <home-page></home-page>

  <script type="module" src="public/components/navbar/navbar.js"></script>
  <script type="module" src="public/components/home/home.js"></script>
</body>

</html>