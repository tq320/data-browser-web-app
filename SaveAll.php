<?php
include "config.php";
// from config.php
$servername = DB_SERVER; 
$username = DB_USERNAME; 
$password = DB_PASSWORD; 
$dbname = DB_NAME;

$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Delete all records from the Game table
$sql = "DELETE FROM Game";
if ($conn->query($sql) === TRUE) {
    //echo "All records deleted successfully.";
} else {
    //echo "Error deleting records: " . $conn->error;
}

if (isset($_POST["collection"])) {
    $collection = json_decode($_POST["collection"], true);
} else {
    $collection = "Collection not received";
}

$stmt2 = $conn->prepare("ALTER TABLE Game AUTO_INCREMENT = 1");

if ($stmt2->execute()) {
    echo "Auto Increment reset successfully";
} else {
    echo "Error deleting record: " . $conn->error;
}

for ($i = 0; $i < sizeof($collection); $i++) {
    $name = $collection[$i]["name"];
    $publisher = $collection[$i]["publisher"];
    $price = $collection[$i]["price"];
    $recentlyUpdated = $collection[$i]["recentlyUpdated"];
    $category = $collection[$i]["category"];
    $image = $collection[$i]["image"];

    $stmt = $conn->prepare("
        INSERT INTO Game (name, publisher, price, recentlyUpdated, category, image) 
        VALUES (?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE 
            publisher = VALUES(publisher),
            price = VALUES(price),
            recentlyUpdated = VALUES(recentlyUpdated),
            category = VALUES(category),
            image = VALUES(image)
    ");

    $stmt->bind_param("ssdsss", $name, $publisher, $price, $recentlyUpdated, $category, $image);

    $stmt->execute();
}

$stmt->close();
$stmt2->close();
$conn->close();

echo "\nCollection saved to server";

?>