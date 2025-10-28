<?php
	ob_start();
	include "fetch_data.php";
	ob_end_clean();
	include "config.php";

	if (isset($_POST['newItem'])){
		$newItem = json_decode($_POST['newItem'],true);
		$data = FetchData();

        // from config.php
        $servername = DB_SERVER; 
        $username = DB_USERNAME; 
        $password = DB_PASSWORD; 
        $dbname = DB_NAME;

		// Start connection to the MySQL server and select the database
		$conn = new mysqli($servername, $username, $password, $dbname);

		// Check if the connection was successful
		if ($conn->connect_error) {
		    die("Connection failed: " . $conn->connect_error);
		} 

		$stmt = $conn->prepare("INSERT INTO Game (name, publisher, price, recentlyUpdated, category, image) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->bind_param("ssdsss", $newItem['name'], $newItem['publisher'], $newItem['price'], $newItem['recentlyUpdated'], $newItem['category'], $newItem['image']); 

        
        $stmt->execute();

        $stmt->close();
		$conn->close();

		echo json_encode($newItem);
	}
?>