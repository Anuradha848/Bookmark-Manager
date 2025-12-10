function generateID() {
  return Math.floor(1000 + Math.random() * 9000);
}

const form = document.getElementById("form-container");
const bookmarklist = document.getElementById("bookmark-list");
const buttons = document.querySelectorAll(".filter-btn");
let bookmarkArr = [];
let filterArr = [];
let currentFilter = "All";

//Add bookmark
form.addEventListener("submit", (e) => {
  e.preventDefault();
  //console.log("hii");   

  const title = document.getElementById("title").value;
  const url = document.getElementById("url").value;
  const category = document.getElementById("category").value;

  const bookmark = {
    id: generateID(),//Date.now();
    title: title,
    url: url,
    category: category
  };
  console.log(bookmark);
  bookmarkArr.push(bookmark);
  saveBookmarks();
  applyfilter();
});

//render bookmarks

function renderBookmarks() {
  if (bookmarkArr.length === 0) {
    bookmarklist.innerHTML = "<p>Noo bookmarks found</p>";
    return;
  }
  bookmarklist.innerHTML = "";
  filterArr.forEach((book) => {
    //console.log("hello");

    //create elements

    const bookmarkItem = document.createElement("div");
    bookmarkItem.classList.add("bookmark-item");
    bookmarkItem.innerHTML = `<div class="bookmark-info">
                  <h3>${book.title}</h3>
                  <a href="https://en.wikipedia.org/Wiki/Ikigai" class="bookmark-link" target="_blank">
                        ${book.url}</a>
                  <div class="bookmark-category">${book.category}</div>
                  </div>
                  <button class="delete-btn">Delete</button>`;
    console.log(bookmarkItem);
    bookmarklist.append(bookmarkItem);
    //delete button
    const deleteBtn = bookmarkItem.querySelector(".delete-btn")
    deleteBtn.addEventListener("click", function () {
      bookmarkArr = bookmarkArr.filter(bookmark => bookmark.id !== book.id);
      //console.log("hiii");
      applyfilter();
      handleDelete();
    });
  });
  function handleDelete(id) {
    //console.log(id);
    bookmarkArr = bookmarkArr.filter((bookmark) => bookmark.id !== id);
    applyfilter();
    saveBookmarks();
  }
}
document.addEventListener("DOMContentLoaded", () => {
  //renderBookmarks();
  applyfilter();
  loadBookmarks();
});

//Filter button 
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    currentFilter = button.getAttribute("data-filter");
    applyfilter();
  });
});



//Apply Filter function

function applyfilter() {
  if (currentFilter === "All") {
    filterArr = bookmarkArr;
  } else if (currentFilter === "Work") {
    filterArr = bookmarkArr.filter(book => book.category === "Work");
  } else if (currentFilter === "Study") {
    filterArr = bookmarkArr.filter(book => book.category === "Study");
  } else {
    filterArr = bookmarkArr.filter(book => book.category === "Entertainment")
  }
  //console.log("hello");
  renderBookmarks();
}

function saveBookmarks() {
  localStorage.setItem("bookmarks", JSON.stringify(bookmarkArr));
}

function loadBookmarks() {
  const stored = localStorage.getItem("bookmarks");
  bookmarkArr = JSON.parse(stored);
  applyfilter();
}

