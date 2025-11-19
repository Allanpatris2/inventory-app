
<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");
include "db.php";

$name  = $_POST['name'];
$qty   = $_POST['qty'];
$price = $_POST['price'];

$sql = "INSERT INTO items (name, qty, price) VALUES ('$name', $qty, $price)";

if ($conn->query($sql)) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false, "error" => $conn->error]);
}
?>
