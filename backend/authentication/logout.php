<?php
session_start();
session_destroy();
header("Location: /PhpTodo/index.php");
exit();

?>