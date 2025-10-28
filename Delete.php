<?php
    ob_start();
    include "fetch_data.php";
    ob_end_clean();
    include "config.php";

    if (isset($_POST['id'])) {
        $id = $_POST['id'];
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

        $stmt = $conn->prepare("DELETE FROM Game WHERE name = ?");
        $stmt->bind_param("s", $data[$id]["name"]); 

        if ($stmt->execute()) {
            echo "\nRecord deleted successfully";
        } else {
            echo "\nError deleting record: " . $conn->error;
        }

        $stmt2 = $conn->prepare("ALTER TABLE Game AUTO_INCREMENT = 1");

        if ($stmt2->execute()) {
            echo "\nAuto Increment reset successfully";
        } else {
            echo "\nError deleting record: " . $conn->error;
        }

        $stmt->close();
        $stmt2->close();
        $conn->close();

        echo "\nRemoved index " . $id+1;
    }
?>