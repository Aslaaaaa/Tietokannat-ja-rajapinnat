const book = {
    bookArray: [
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
    ],

    getAllBooks: function() {
        console.log(this.bookArray);
    },
    getOneBook: function (x) {
        console.log(this.bookArray.find(function(book) {
            return book.id_book === x;
        }));
    },
    addBook: function(id_book, name, author, isbn) {
        this.bookArray.push({
            id_book: id_book,
            name: name,
            author: author,
            isbn: isbn
        });
    }
};

book.getAllBooks();
book.getOneBook(2);

book.addBook(4, "Dune", "Frank Herbert", "9780451524934");
book.getAllBooks();