const bookArray = [
    {
        id_book: 1,
        name: "Harry Potter",
        author: "J.K. Rowling",
        isbn: "9780747532699"
    },
    {
        id_book: 2,
        name: "The Hobbit",
        author: "J.R.R. Tolkien",
        isbn: "9780747532696"
    },
    {
        id_book: 3,
        name: "1984",
        author: "George Orwell",
        isbn: "9780451524935"
    }
];
console.log(typeof bookArray);
console.log(bookArray);
console.log(bookArray[0]);
console.log(bookArray[0].name);
console.log(bookArray.length);
bookArray.forEach(function(book) {
console.log(book.name)
});