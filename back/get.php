<?php

require_once("connection.php");

$id = $_GET["id"] ?? null;

if ($id) {

    $sql = "SELECT * FROM products WHERE id = $id";
    $result = mysqli_query($conn, $sql);

    $product = mysqli_fetch_assoc($result);

    header("Content-Type: application/json");

    echo json_encode($product);
    exit;
}


$sql = "SELECT * FROM products";
$result = mysqli_query($conn, $sql);

$products = [];

while ($row = mysqli_fetch_assoc($result)) {
    $products[] = $row;
}

header("Content-Type: application/json");

echo json_encode($products);

