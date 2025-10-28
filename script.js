class VideoGame {
	constructor(name, publisher, price, recentlyUpdated, category, image) {
		this.name = name;
		this.publisher = publisher;
		this.price = price;
		this.recentlyUpdated = recentlyUpdated;
		this.category = category;
		this.image = image;
	}
}

let httpRequest;
let data = [];
let edit = false;
let init = true;
let currentCard = 0;

/////// FUNCTIONS FOR RETRIEVING DATA ///////

// Get data from server
function LoadData(){
  httpRequest = new XMLHttpRequest();
  if (!httpRequest) {
    alert('Cannot create an XMLHTTP instance');
    return false;
  }
  httpRequest.onreadystatechange = GetResponse; 

  httpRequest.open('GET','fetch_data.php'); 
	httpRequest.send();
}

function GetResponse(){
	try {
		if (httpRequest.readyState === XMLHttpRequest.DONE) {
			if (httpRequest.status === 200) {      
				data = JSON.parse(httpRequest.responseText);
				CreateQueryTable(data);
				UpdateListOfImageFiles();

				// Display the first card onload if card is in database
				if (init && data.length > 0){
					GetCard("first");
					init = false;
				}
			}	 
			else {
			    alert('There was a problem with the request.');
			}
		}
	}
	catch( e ) { 
			document.getElementById("echoBox").value += "\n\nCaught Exception: " + e.description;
			document.getElementById("echoBox").value += "\nIf exception is 'undefined', the database is empty";
			document.getElementById("echoBox").value += "\nSolution to 'undefined', click 'JSON to Database' or 'Insert' command";
	}
}

function CreateQueryTable(data){
		let queryTbl = document.getElementById("queryTbl");
		let sortSelector = document.getElementById("sort");
		let headers = Object.keys(data[0]);

		// Put all headers for selection in filter
		let str1 = "";
		for (let i = 0; i < headers.length; i++){
			str1 += "<option value=";
			str1 += headers[i];
			str1 += ">";
			str1 += headers[i];
			str1 += "</option>";
		}
		sortSelector.innerHTML = str1;

		// Put all headers in query table
		let str2 = "<tr>";
		for (let i = 0; i < headers.length; i++){
			str2 += "<th>";
			str2 += headers[i];
			str2 += "</th>";
		}
		str2 += "</tr>";

		// Put all data in query table
		for (let i = 0; i < data.length; i++){
			str2 += "<tr>"
			for (let j = 0; j < headers.length; j++){
				str2 += "<td>";
				str2 += data[i][headers[j]];
				str2 += "</td>";
			}
			str2 += "</tr>"
		}
		queryTbl.innerHTML = str2; 
}

function UpdateQueryTable(){
	let httpRequest = new XMLHttpRequest(); 
  if (!httpRequest) { 
      alert('Cannot create an XMLHTTP instance');
      return false;
  }
  httpRequest.onreadystatechange = function() {
    if (httpRequest.readyState === XMLHttpRequest.DONE) {
      if (httpRequest.status === 200) {
      	let response = httpRequest.responseText;
      	let sortType = document.getElementById("sort").value;
      	let sortedData = JSON.parse(response);
      	CreateQueryTable(sortedData);
      	document.getElementById("sort").value = sortType;
      } 
      else {
        console.error("Request failed with status:", httpRequest.status);
      }
    }
  };

  let sortType = document.getElementById("sort").value;
  httpRequest.open('GET', 'Sort.php?sortType=' + sortType);
  httpRequest.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
  httpRequest.send();
}

function UpdateListOfImageFiles(){
  let httpRequest = new XMLHttpRequest(); 
  if (!httpRequest) { 
      alert('Cannot create an XMLHTTP instance');
      return false;
  }

  httpRequest.onreadystatechange = function() {
    if (httpRequest.readyState === XMLHttpRequest.DONE) {
      if (httpRequest.status === 200) {
        // Parse the response (image filenames as JSON)
        let response = httpRequest.responseText;
        let imageList = JSON.parse(response);

        // Get the image selector dropdown element
        let imageSelector = document.getElementById("imagesList");
        let str = "";

        // Create the options for the dropdown from the image list
        for (let i = 0; i < imageList.length; i++) {
				  str += "<option value='"+ imageList[i] + "'>" + imageList[i] + "</option>";
				}

        // Update the dropdown with the image options
        imageSelector.innerHTML = str;
      } else {
        console.error("Request failed with status:", httpRequest.status);
      }
    }
  };

  // Send the request to the PHP script to fetch the list of images
  httpRequest.open('GET', 'fetch_images.php');
  httpRequest.send();
}

function UpdateImage() {
	let selectedImg = document.getElementById("imagesList").value;
	document.getElementById("image").src = "images/" + selectedImg;
}


function GetCard(type){
	let httpRequest = new XMLHttpRequest(); 
  if (!httpRequest) { 
      alert('Cannot create an XMLHTTP instance');
      return false;
  }
  httpRequest.onreadystatechange = function() {
    if (httpRequest.readyState === XMLHttpRequest.DONE) {
      if (httpRequest.status === 200) {
      	// the php file echos the retrieved item
      	let response = httpRequest.responseText;
      	let responseObj = JSON.parse(response);
      	// command feedback
      	document.getElementById("echoBox").value += "\n\nCard retrieved from database:\n" + response;
      	// update card to retrieved item
      	UpdateCard(responseObj);
      } 
      else {
        console.error("Request failed with status:", httpRequest.status);
      }
    }
  };
  let currentIndex = "currentIndex=" + currentCard;
  let dispType = "type=" + type;
  httpRequest.open('GET', 'GetItem.php?' + currentIndex + "&" + dispType);
  httpRequest.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
  httpRequest.send();
}


// NEXT (->)
function GetNext(){
	GetCard("next");
}

// PREVIOUS (<-)
function GetPrevious(){
	GetCard("prev");
}

// FIRST (|<-)
function GetFirst(){
	GetCard("first");
}

// LAST (->|)
function GetLast(){
	GetCard("last");
}

/////// FUNCTIONS FOR SAVING DATA ///////

// Save card to server
function SaveCard() {
	Save();
	let httpRequest = new XMLHttpRequest(); 

	if (!httpRequest) { 
		alert('Cannot create an XMLHTTP instance');
		return false;
	}

	httpRequest.onreadystatechange = function() {
		if (httpRequest.readyState === XMLHttpRequest.DONE) {
			if (httpRequest.status === 200) {
				let response = httpRequest.responseText;
				document.getElementById("echoBox").value += "\n\n" + response;
				LoadData();
			} 
			else {
				console.error("Request failed with status:", httpRequest.status);
			}
		}
	};

	httpRequest.open('POST', 'SaveCard.php');
	httpRequest.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');

	//console.log(JSON.stringify(data[currentCard]));
	//console.log(data[currentCard]["id"]);
	let params = "id=" + data[currentCard]["id"] + "&newData=" + JSON.stringify(data[currentCard]);
	httpRequest.send(params);
}

// Save collection to server
function SaveAll(){
	Save();
	let httpRequest = new XMLHttpRequest(); 

  if (!httpRequest) { 
      alert('Cannot create an XMLHTTP instance');
      return false;
  }


  let obj = JSON.stringify(data);
  httpRequest.onreadystatechange = function() {
    if (httpRequest.readyState === XMLHttpRequest.DONE) {
      if (httpRequest.status === 200) {
      	let response = httpRequest.responseText;
      	document.getElementById("echoBox").value += "\n\n" + response;
      	LoadData();
      } 
      else {
        console.error("Request failed with status:", httpRequest.status);
      }
    }
  };

  httpRequest.open('POST', 'SaveAll.php');
  httpRequest.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
  httpRequest.send("collection=" + obj);
}

// Save card locally
function Save(){
	let viewCard = data[currentCard];
	viewCard["name"] = document.getElementById("name").value;
	viewCard["publisher"] = document.getElementById("publisher").value;
	viewCard["price"] = document.getElementById("price").value;
	viewCard["recentlyUpdated"] = String(Boolean(document.getElementById("recentlyUpdated").checked));
	viewCard["category"] = document.getElementById("category").value;
	fullSrc = document.getElementById("image").src;
	viewCard["image"] = fullSrc.split('/').pop();
	viewCard["imagesList"] = document.getElementById("imagesList").value;
	document.getElementById("echoBox").value += "\n\nCard saved locally";
}

function UploadImage() {
    const fileInput = document.getElementById('fileInput');
    
    // Check if a file is selected
    if (fileInput.files.length === 0) {
        document.getElementById('echoBox').value += '\n\nPlease select a file to upload.';
        return;
    }

    // Create a new FormData object to hold the file data
    const formData = new FormData();
    formData.append('fileup', fileInput.files[0]);

    let httpRequest = new XMLHttpRequest();
    if (!httpRequest) {
        alert('Cannot create an XMLHTTP instance');
        return false;
    }
    httpRequest.onreadystatechange = function() {
        if (httpRequest.readyState === XMLHttpRequest.DONE) {
            if (httpRequest.status === 200) {
                let response = httpRequest.responseText;
                document.getElementById("echoBox").value += "\n\n" + response; 
                UpdateListOfImageFiles();
            } else {
                console.error("Request failed with status:", httpRequest.status);
            }
        }
    };
    httpRequest.open('POST', 'uploadfile.php');
    httpRequest.send(formData);
}


/////// FUNCTIONS FOR DISPLAYING THE CARD ///////

// Change displayed card to responseObj and update currentCard to index of responseObj
function UpdateCard(responseObj){
	document.getElementById("name").disabled = true;
	document.getElementById("publisher").disabled = true;
	document.getElementById("price").disabled = true;
	document.getElementById("recentlyUpdated").disabled = true;
	document.getElementById("category").disabled = true;
	document.getElementById("name").value = responseObj["name"];
	document.getElementById("publisher").value = responseObj["publisher"];
	document.getElementById("price").value = responseObj["price"];
	document.getElementById("recentlyUpdated").checked = responseObj["recentlyUpdated"] === 'true';
	document.getElementById("category").value = responseObj["category"];
	document.getElementById("image").src = "images/" + responseObj["image"];
	document.getElementById("imagesList").value = responseObj["image"];
	currentCard = responseObj["currentIndex"];
	document.getElementById("cardInfo").innerHTML = "(" + parseInt(currentCard+1) + "/" + data.length + ")";
	//console.log(currentCard);
}

/////// COLLECTION COMMANDS ///////

// EDIT
function Edit(){
	// toggle editing to value of edit (boolean)
	// e.g. if edit is false, then the disabled feature is turned off, which enables editing
	document.getElementById("name").disabled = edit;
	document.getElementById("publisher").disabled = edit;
	document.getElementById("price").disabled = edit;
	document.getElementById("recentlyUpdated").disabled = edit;
	document.getElementById("category").disabled = edit;
	document.getElementById("imagesList").disabled = edit;
	document.getElementById("updImg").disabled = edit;

	edit = !edit; // set to true if false, false if true
	document.getElementById("echoBox").value += "\n\nEditing set to " + edit;
}

// INSERT
function PostIns(){
	let httpRequest = new XMLHttpRequest(); 

  if (!httpRequest) { 
      alert('Cannot create an XMLHTTP instance');
      return false;
  }

  // default card template
	let newCard = new VideoGame("Name" + data.length, "Publisher", "0", "false", "FPS", "img_none.png");

  httpRequest.onreadystatechange = function() {
    if (httpRequest.readyState === XMLHttpRequest.DONE) {
      if (httpRequest.status === 200) {
      	// command feedback
      	document.getElementById("echoBox").value += "\n\nInserted new card at index " + data.length;
      	// update local data to match data in database and display currentCard
      	LoadData();
      	// update display card;
      	GetCard("last");
      } 
      else {
        console.error("Request failed with status:", httpRequest.status);
      }
    }
  };

  // insert new card (using default card template) into database
  httpRequest.open('POST', 'Insert.php');
  httpRequest.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
  httpRequest.send("newItem=" + JSON.stringify(newCard));
}

// DELETE
function PostDel(){
	//console.log(data.length);
	if (data.length > 1){
		let httpRequest = new XMLHttpRequest(); 
	  if (!httpRequest) { 
	      alert('Cannot create an XMLHTTP instance');
	      return false;
	  }
	  httpRequest.onreadystatechange = function() {
	    if (httpRequest.readyState === XMLHttpRequest.DONE) {
	      if (httpRequest.status === 200) {
					let response = httpRequest.responseText;
					document.getElementById("echoBox").value += "\n\n" + response;
	      	// update local data to match data in database
	      	LoadData();
	      	// update display card;
	      	GetCard("first");
	      } 
	      else {
	        console.error("Request failed with status:", httpRequest.status);
	      }
	    }
	  };
	  httpRequest.open('POST', 'Delete.php');
	  httpRequest.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
	  httpRequest.send("id=" + currentCard)
	}
	else {
		// there are no cards left in the collection to delete (one minimum must stay in collection)
		document.getElementById("echoBox").value += "\n\n" + "Error: one card must remain in the collection";
	}
}

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
///////////////// MISC FUNCTIONS //////////////////

// Transfers data from JSON to database
function JsonToDB(){
  httpRequest = new XMLHttpRequest();
  if (!httpRequest) {
    alert('Cannot create an XMLHTTP instance');
    return false;
  }

  httpRequest.onreadystatechange = JsonToDBResponse;

  httpRequest.open('GET','JsonToDB.php'); 
	httpRequest.send();
}


function JsonToDBResponse(){
		try {
		if (httpRequest.readyState === XMLHttpRequest.DONE) {
			if (httpRequest.status === 200) {      
				let response = httpRequest.responseText;
				document.getElementById("echoBox").value += "\n\n" + response;
				GetCard("first");
				location.reload(); // reload webpage
			}	 
			else {
			    alert('There was a problem with the request.');
			}
		}
	}
	catch( e ) { 
	alert('Caught Exception: ' + e.description);
	}
}
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////



////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

///////////////// THESE FUNCTIONS ARE NO LONGER USED //////////////////
////// THESE FUNCTIONS ONLY MODIFY THE DATA ARRAY OR CILENT SIDE //////

// Change displayed card to obj in index i of data
function DisplayObject(i){
	document.getElementById("name").value = data[i].name;
	document.getElementById("publisher").value = data[i].publisher;
	document.getElementById("price").value = data[i].price;
	document.getElementById("recentlyUpdated").checked = data[i].recentlyUpdated === 'true';
	document.getElementById("category").value = data[i].category;
	document.getElementById("image").src = "images/" + data[i].image;
	document.getElementById("imagesList").value = data[i].image;
	document.getElementById("cardInfo").innerHTML = "(" + parseInt(i+1) + "/" + data.length + ")";
}

function Beginning(){
	currentCard = 0;
	DisplayObject(currentCard);
}

function End(){
	currentCard = data.length-1;
	DisplayObject(currentCard);
}

function Previous(){
	if (currentCard > 0){
		currentCard--;
		DisplayObject(currentCard);
	}
}

function Next(){
	if (currentCard < data.length-1){
		currentCard++;
		DisplayObject(currentCard);
	}
}

function Delete(){
	let delCard = currentCard;
	data.splice(currentCard,1); 
	currentCard = 0;
	DisplayObject(0);
	return delCard;
}

function Insert(){
	let newCard = new VideoGame("Name", "Publisher", "0", "false", "First Person Shooter", "no image");
	data.push(newCard);
	currentCard = data.length-1;
	DisplayObject(currentCard);
	document.getElementById("echoBox").value = JSON.stringify(newCard);
	return newCard;
}

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
