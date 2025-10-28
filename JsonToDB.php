<?php
	include "config.php";
    // from config.php
    $servername = DB_SERVER; 
    $username = DB_USERNAME; 
    $password = DB_PASSWORD; 
    $dbname = DB_NAME;

	$conn = new mysqli($servername, $username, $password);
	if ($conn->connect_error) {
    	die("Connection failed: " . $conn->connect_error ."<br>");
	} 
	echo "\nConnected successfully";

	$sql = 'DROP DATABASE IF EXISTS projectdatabrowser';  // Add 'IF EXISTS' to avoid errors if the database doesn't exist
	if ($conn->query($sql)) {
	    echo "\nDatabase projectdatabrowser was successfully dropped";
	} else {
	    echo "\nError dropping database: " . $conn->error . "<br>";
	}

	$sql = "CREATE DATABASE projectdatabrowser";
	if ($conn->query($sql) === TRUE) {
	    echo "\nDatabase created successfully";
	} else {
	    echo "\nError creating database: " . $conn->error ."<br>";
	}

	$conn->close();

	// Reconnect to the newly created database
	$conn = new mysqli($servername, $username, $password, $dbname);
	if ($conn->connect_error) {
	    die("Connection failed: " . $conn->connect_error);
	} 

	// Create the Game table 
	$sql = "CREATE TABLE Game (
		id INT AUTO_INCREMENT PRIMARY KEY,
		name VARCHAR(30) NOT NULL, 
		publisher VARCHAR(30) NOT NULL,
		price DECIMAL(10,2), 
		recentlyUpdated VARCHAR(30),
		category VARCHAR(30),
		image VARCHAR(30)
	)";

	if ($conn->query($sql) === TRUE) {
		echo "\nTable Game created successfully";
	} else {
		echo "\nError creating table: " . $conn->error ."<br>";
	}

	// Prepare for inserting data into the Game table
	$stmt = $conn->prepare("INSERT INTO Game (name, publisher, price, recentlyUpdated, category, image) VALUES (?, ?, ?, ?, ?, ?)");
	if ($stmt == FALSE) {
		echo "\nThere is a problem with prepare";
		echo $conn->error;
	}
	$stmt->bind_param("ssdsss", $name, $publisher, $price, $recentlyUpdated, $category, $image);

	// Read JSON file and insert data into the database
	$filename = "mycollection.json";
	$str = file_get_contents($filename);
	$data = json_decode($str, true);

	for ($i = 0; $i < sizeof($data); $i++) {
		$name = $data[$i]["name"];
		$publisher = $data[$i]["publisher"];
		$price = $data[$i]["price"];
		$recentlyUpdated = $data[$i]["recentlyUpdated"];
		$category = $data[$i]["category"];
		$image = $data[$i]["image"];
		$stmt->execute();
	}

	echo "\nData moved from {$filename} to database";

	$stmt->close();
	$conn->close();
?>