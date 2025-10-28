<?php
	$directory = 'images';
	$images = array();

	// Open the directory
	if ($handle = opendir($directory)) {
	    // Loop through files in the directory
	    while (($file = readdir($handle)) !== false) {
	        // Check if the file is an image (based on its extension)
	        $ext = strtolower(pathinfo($file, PATHINFO_EXTENSION));
	        if (in_array($ext, ['jfif', 'jpg', 'jpeg', 'png', 'gif'])) {
	            $images[] = $file;
	        }
	    }
	    closedir($handle);
	}

	// Return the image filenames as JSON
	echo json_encode($images);
?>