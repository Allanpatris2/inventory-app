<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

include "db.php";


if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}


$input = file_get_contents('php://input');
$data = json_decode($input, true);


if (!$data) {
    echo json_encode(["success" => false, "message" => "Invalid input - raw input: " . $input]);
    exit;
}


if (!isset($data['username']) || !isset($data['password'])) {
    echo json_encode(["success" => false, "message" => "Invalid input - missing username or password"]);
    exit;
}

$username = $data['username'];
$password = $data['password'];


$sql = "SELECT * FROM admins WHERE username='$username' LIMIT 1";
$result = $conn->query($sql);

if ($result && $result->num_rows > 0) {
    $admin = $result->fetch_assoc();
    if ($password === $admin['password']) {
        echo json_encode(["success" => true, "message" => "Login successful"]);
    } else {
        echo json_encode(["success" => false, "message" => "Wrong password"]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Admin not found"]);
}
