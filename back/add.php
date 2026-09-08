<?php
require_once("connection.php");

$name = mysqli_real_escape_string($conn, $_POST["name"]);
$description = mysqli_real_escape_string($conn, $_POST["description"]);
$price = mysqli_real_escape_string($conn, $_POST["price"]);

$sql = "INSERT INTO products (name, description, price)
        VALUES ('$name', '$description', '$price')";

if (mysqli_query($conn, $sql)) {
    echo "Product added successfully";
} else {
    echo "Error: " . mysqli_error($conn);
}


