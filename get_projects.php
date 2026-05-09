<?php
header('Content-Type: application/json');
header("Access-Control-Allow-Origin: *");

// إعدادات الاتصال بقاعدة البيانات
$servername = "localhost";
$username = "root";
$password = ""; 
$dbname = "portfolio_db";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}

// جلب المشاريع من الجدول
$sql = "SELECT * FROM projects";
$result = $conn->query($sql);

$projects = array();
if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $projects[] = $row;
    }
}

echo json_encode($projects);
$conn->close();
?>