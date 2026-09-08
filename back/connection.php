<?php

$envFile = __DIR__ . '/../.env';
$env = (file_exists($envFile)) ? parse_ini_file($envFile) : [];

$host     = $env['DB_HOST'];
$username = $env['DB_USER'];
$password = $env['DB_PASS'];
$dbname   = $env['DB_NAME'];

$conn = mysqli_connect($host, $username, $password, $dbname);

