1. GET – Display all books
- Method: GET
- URL: http://localhost:3000/books
- Click Send.
Output: Displays all 3 books.
2. GET – Display book by ID
- Method: GET
- URL: http://localhost:3000/books/1
- Click Send.
Output: Displays only book ID 1.
3. POST – Add a new book
- Method: POST
- URL: http://localhost:3000/books
- Select Body → raw → JSON.
Enter:
{
    "title": "JavaScript",
    "author": "John",
    "price": 20,
    "quantity": 5
}


Click Send.

Output: Displays the newly added book with ID 4.
4. PUT – Update complete book details
- Method: PUT
- URL: http://localhost:3000/books/1
- Select Body → raw → JSON.
Enter:
{
    "title": "Python Programming",
    "author": "David",
    "price": 30,
    "quantity": 15
}


Click Send.

Output: All book details of ID 1 are updated.
5. PATCH – Update selected book details
- Method: PATCH
- URL: http://localhost:3000/books/1
- Select Body → raw → JSON.
Enter:
{
    "price": 50
}


Click Send.

Output: Only the price changes to 50. Other details remain unchanged.
6. DELETE – Delete a book
- Method: DELETE
- URL: http://localhost:3000/books/2
- Click Send.
Output:
{
    "message": "Book deleted successfully"
}
