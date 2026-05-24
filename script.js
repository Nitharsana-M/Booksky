var popupoverlay = document.querySelector(".popup-overlay");
var popup = document.querySelector(".popup");
var addPopupButton = document.getElementById("add-popup");
var closePopupButton = document.getElementById("close-popup");
addPopupButton.addEventListener("click", openPopup);
closePopupButton.addEventListener("click",closePopup)

function openPopup(){
    popupoverlay.style.display = "block";
    popup.style.display = "block";
}

function closePopup(){
    event.preventDefault();
    popupoverlay.style.display = "none";
    popup.style.display = "none";
}

var container = document.querySelector(".container");
var bookTitle = document.getElementById("book-title");
var bookAuthor = document.getElementById("book-author");
var bookDescription = document.getElementById("book-description");
var addBookButton = document.getElementById("save-book");
addBookButton.addEventListener("click", addBook);

function addBook(){
    event.preventDefault();
    var div = document.createElement("div");
    div.setAttribute("class","book-container");
    div.innerHTML = `<h2>${bookTitle.value}</h2>
    <h3>${bookAuthor.value}</h3>
    <p>${bookDescription.value}</p>
    <button onclick="deleteBook(event)">Delete</button>`;
    container.appendChild(div);
    bookTitle.value = "";
    bookAuthor.value = "";
    bookDescription.value="";
    popupoverlay.style.display = "none";
    popup.style.display = "none";
    closePopup();
}

function deleteBook(event){
    event.target.parentElement.remove();
}