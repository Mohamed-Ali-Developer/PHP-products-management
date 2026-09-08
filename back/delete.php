<?php
require_once("connection.php");

$id = (int)$_GET["id"]; 

$sql = "DELETE FROM products WHERE id = $id"; 

if (mysqli_query($conn, $sql)) {
    echo "Product deleted successfully";
} else {
    echo "Error: " . mysqli_error($conn);
}

