<?php
	ob_start();
	include "fetch_data.php";
	ob_end_clean();
	
	$data = FetchData(); // Function defined in fetch_data.php


	if (isset($_GET["currentIndex"])) {
	    $currentIndex = $_GET["currentIndex"];
	}
	else{
		$currentIndex = "Invalid";
	}

	if (isset($_GET["type"])) {
	    $type = $_GET["type"];
	}
	else{
		$type = "No Type";
	}

	if ($currentIndex == "Invalid"){
		echo "Error: Invalid Index";
	}
	else{
		// Case: first card and trying to go previous, or trying to go to last card
		if ($currentIndex == 0 && $type == "prev" || $type == "last"){
			$currentIndex = sizeof($data)-1;
		}
		// Case: last card and trying to go next, or trying to go to first card
		else if ($currentIndex == sizeof($data)-1 && $type == "next" || $type == "first"){
			$currentIndex = 0;
		}
		// Case: going to previous card
		else if ($type == "prev"){
			$currentIndex = $currentIndex-1;
		}
		// Case: going to next card
		else if ($type == "next"){
			$currentIndex = $currentIndex+1;
		}

		$cardInfo = [
	        "name" => $data[$currentIndex]["name"],
	        "publisher" => $data[$currentIndex]["publisher"],
	        "price" => $data[$currentIndex]["price"],
	        "recentlyUpdated" => $data[$currentIndex]["recentlyUpdated"],
	        "category" => $data[$currentIndex]["category"],
	        "image" => $data[$currentIndex]["image"],
	        "currentIndex" => $currentIndex
		];

		echo json_encode($cardInfo);
	}
?>