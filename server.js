

const express = require('express');
const app = express();

app.use(express.json());

let books = [
    { id: 1, title: "Java", price: 200 },
    { id: 2, title: "Python", price: 300 }
];

// GET - Display all books
app.get('/books', (req, res) => {
    res.json(books);
});

// GET - Display book by ID
app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id == req.params.id);
    res.json(book || { message: "Book not found" });
});

// POST - Add book
app.post('/books', (req, res) => {
    const book = { id: Date.now(), ...req.body };
    books.push(book);
    res.json(book);
});

// PUT - Update complete book
app.put('/books/:id', (req, res) => {
    const book = books.find(b => b.id == req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    Object.assign(book, req.body);
    res.json(book);
});

// PATCH - Update selected details
app.patch('/books/:id', (req, res) => {
    const book = books.find(b => b.id == req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    Object.assign(book, req.body);
    res.json(book);
});

// DELETE - Delete book
app.delete('/books/:id', (req, res) => {
    books = books.filter(b => b.id != req.params.id);
    res.json({ message: "Book deleted successfully" });
});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});

------------------------------------------------------------------------------

Postman – CRUD Operations
Open Postman in VS Code.

Click New HTTP Request.

Select the required method.

Enter the URL.

For POST, PUT and PATCH: Body → raw → JSON.

Enter the JSON data and click Send.

Check the response output.

All 6 operations
Method

URL

GET

http://localhost:3000/books

GET

http://localhost:3000/books/1

POST

http://localhost:3000/books

PUT

http://localhost:3000/books/1

PATCH

http://localhost:3000/books/1

DELETE

http://localhost:3000/books/1

POST – Body
{
  "title": "Java",
  "author": "James",
  "price": 30
}

PUT – Body
{
  "title": "Python",
  "author": "Guido",
  "price": 40
}

PATCH – Body
{
  "price": 50
}

DELETE – No body required
Select DELETE → Enter URL → Click Send.

Expected output:

{
  "message": "Book deleted successfully"
}
