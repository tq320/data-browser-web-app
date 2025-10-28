<?php
	declare(strict_types=1);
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

	if (isset($_POST["id"])) {
	    $id = json_decode($_POST["id"], true);
	}
	else{
		$id = "ID not received";
	}

	if (isset($_POST["newData"])) {
	    $cardData = json_decode($_POST["newData"], true);
	}
	else{
		$cardData = "Card Data not received";
	}


	$name = $cardData["name"];
	$publisher = $cardData["publisher"];
	$price = $cardData["price"];
	$recentlyUpdated = $cardData["recentlyUpdated"];
	$category = $cardData["category"];
	$image = $cardData["image"];

	$stmt = $conn->prepare("
		UPDATE Game
		SET name = ?, publisher = ?, price = ?, recentlyUpdated = ?, category = ?, image = ?
		WHERE id = ?;
	");

	$stmt->bind_param("ssdsssi", $name, $publisher, $price, $recentlyUpdated, $category, $image, $id);

	$stmt->execute();

	$stmt->close();
	$conn->close();

	echo "Card saved to server";
?>