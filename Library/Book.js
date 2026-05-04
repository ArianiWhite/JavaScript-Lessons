const myLibrary = [];

function Book(title, author, year) {
  // the constructor...
  this.title = title;
  this.author = author;
  this.year = year;
}

function displayLibrary() {
    // loop through the array and display each book's info
    myLibrary.forEach((book) => {
        console.log(`${book.title} by ${book.author}, published in ${book.year}`);
    });
}

function removeBookFromLibrary(title) {
  // find the book by title and remove it from the array
  const index = myLibrary.findIndex(book => book.title === title);
  if (index !== -1) {
    myLibrary.splice(index, 1);
    console.log(`Removed "${title}" from the library.`);
  } else {
    console.log(`Book titled "${title}" not found in the library.`);
  }
}
function NewButton() {
    // create a new button element
    const button = document.createElement('button');
    button.textContent = 'Add Book';
    // add an event listener to the button
    button.addEventListener('click', () => {
        const title = prompt('Enter the book title:');
        const author = prompt('Enter the book author:');
        const year = prompt('Enter the publication year:');
        addBookToLibrary(title, author, year);
        displayLibrary();
    });
    // append the button to the body
    document.body.appendChild(button);
}

function addBookToLibrary(title, author, year) {
  // take params, create a book then store it in the array
  const newBook = new Book(title, author, year);
  myLibrary.push(newBook);
}
