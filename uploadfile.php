<?php

$target_dir = "images/"; 
$target_file = $target_dir . basename($_FILES["fileup"]["name"]);

$uploadOk = 1;
$imageFileType = pathinfo($target_file, PATHINFO_EXTENSION);

// Check if the file is a valid image
if(isset($_FILES["fileup"])) {
    $check = getimagesize($_FILES["fileup"]["tmp_name"]);
    if($check !== false) {
        $uploadOk = 1;
    } else {
        echo "File is not an image.";
        $uploadOk = 0;
    }

    // Check if file already exists
    if (file_exists($target_file)) {
        echo "The file already exists.";
        $uploadOk = 0;
    }

    // Check file size (limit 500KB)
    if ($_FILES["fileup"]["size"] > 500000) {
        echo "The file is too large.";
        $uploadOk = 0;
    }

    // Allow only certain file formats 
    if($imageFileType != "jpg" && $imageFileType != "png" && $imageFileType != "jfif" && $imageFileType != "jpeg") {
        echo "Only JPG,PNG,JFIF,JPEG files are allowed.";
        $uploadOk = 0;
    }

    // If all checks pass, move the uploaded file
    if ($uploadOk == 1) {
        if (move_uploaded_file($_FILES["fileup"]["tmp_name"], $target_file)) {
            echo "The file ". basename($_FILES["fileup"]["name"]). " has been uploaded.";
        } else {
            echo "Sorry, there was an error uploading your file.";
        }
    }
} else {
    echo "No file uploaded.";
}

?>