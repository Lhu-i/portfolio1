<?php
// تحديد نوع المحتوى ليكون JSON
header('Content-Type: application/json');
// السماح بالاتصال من أي مصدر (مفيد أثناء التطوير)
header("Access-Control-Allow-Origin: *");

// معلومات الاتصال بقاعدة بيانات XAMPP الافتراضية
$servername = "localhost";
$username = "root";
$password = ""; 
$dbname = "portfolio_db";

// إنشاء الاتصال
$conn = new mysqli($servername, $username, $password, $dbname);

// التحقق من الاتصال
if ($conn->connect_error) {
    die(json_encode(["error" => "فشل الاتصال بقاعدة البيانات: " . $conn->connect_error]));
}

// استعلام لجلب كل المشاريع
$sql = "SELECT * FROM projects";
$result = $conn->query($sql);

$projects = array();

if ($result->num_rows > 0) {
    // تخزين كل صف في المصفوفة
    while($row = $result->fetch_assoc()) {
        $projects[] = $row;
    }
}

// تحويل المصفوفة إلى JSON وطباعتها
echo json_encode($projects);

// إغلاق الاتصال
$conn->close();
?>