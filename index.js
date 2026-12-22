npm init -y
npm install express


const express = require('express');
const app = express();

app.use(express.json());

let books = [
    { id: 1, title: "Harry Potter", author: "J.K. Rowling", price: 20 },
    { id: 2, title: "Wings of Fire", author: "A.P.J. Abdul Kalam", price: 15 },
    { id: 3, title: "The Alchemist", author: "Paulo Coelho", price: 25 }
];

let nextId = 4;

app.get('/books', (req, res) => {
    res.json(books);
});

app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id === Number(req.params.id));
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
});

app.post('/books', (req, res) => {
    const book = {
        id: nextId++,
        title: req.body.title,
        author: req.body.author,
        price: req.body.price
    };
    books.push(book);
    res.status(201).json(book);
});

app.put('/books/:id', (req, res) => {
    const book = books.find(b => b.id === Number(req.params.id));
    if (!book) return res.status(404).json({ message: "Book not found" });

    book.title = req.body.title;
    book.author = req.body.author;
    book.price = req.body.price;

    res.json(book);
});

app.patch('/books/:id', (req, res) => {
    const book = books.find(b => b.id === Number(req.params.id));
    if (!book) return res.status(404).json({ message: "Book not found" });

    Object.assign(book, req.body);
    res.json(book);
});

app.delete('/books/:id', (req, res) => {
    const index = books.findIndex(b => b.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ message: "Book not found" });

    books.splice(index, 1);
    res.json({ message: "Book deleted successfully" });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});

----------------
  node index.js
