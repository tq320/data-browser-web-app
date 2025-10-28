<?php
	include "config.php";
    // from config.php
    $servername = DB_SERVER; 
    $username = DB_USERNAME; 
    $password = DB_PASSWORD; 
    $dbname = DB_NAME;

	if (isset($_GET["sortType"])) {
	    $sortType = $_GET["sortType"];
	}
	else{
		$sortType = "Invalid";
	}

	//echo $sortType;

	
	// Start connection to the MySQL server and select the database
	$conn = new mysqli($servername, $username, $password, $dbname);

	// Check if the connection was successful
	if ($conn->connect_error) {
	    die("Connection failed: " . $conn->connect_error);
	} 

	// Define the SQL query to fetch data from the "Game" table
	$query = "SELECT * FROM Game ORDER BY " . $sortType; 

	// Execute the query and store the result
	$result = $conn->query($query);

	// Check if the query returned any rows
	if ($result->num_rows > 0) {
	    // Fetch the results as an associative array
	    $data = $result->fetch_all(MYSQLI_ASSOC);
	} else {
	    // If no data is found, return an empty array
	    $data = [];
	}

	// Close the database connection
	$conn->close(); 

	echo json_encode($data);
?>