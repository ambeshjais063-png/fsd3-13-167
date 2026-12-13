
import express from 'express';

const app = express();

app.use(express.json());

let books = [
    {
        id: 1,
        title: "The Alchemist",
        author: "Paulo Coelho",
        price: 350,
        category: "Fiction"
    },
    {
        id: 2,
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        price: 400,
        category: "Finance"
    },
    {
        id: 3,
        title: "Clean Code",
        author: "Robert C. Martin",
        price: 550,
        category: "Programming"
    }
];

// GET all books
app.get('/books', (req, res) => {
    res.status(200).json(books);
});

// GET book by ID
app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id === Number(req.params.id));

    if (!book) {
        return res.status(404).json({ message: 'Book not found' });
    }

    res.json(book);
});

// POST new book
app.post('/books', (req, res) => {
    const newBook = req.body;

    if (
        newBook.id === undefined ||
        !newBook.title ||
        !newBook.author ||
        newBook.price === undefined ||
        !newBook.category
    ) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    if (books.some(b => b.id === Number(newBook.id))) {
        return res.status(400).json({ message: 'Book ID already exists' });
    }

    books.push(newBook);

    res.status(201).json({
        message: 'Book added successfully',
        book: newBook
    });
});

// PUT update book
app.put('/books/:id', (req, res) => {
    const id = Number(req.params.id);

    const index = books.findIndex(b => b.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Book not found' });
    }

    const updatedBook = req.body;

    if (
        !updatedBook.title ||
        !updatedBook.author ||
        updatedBook.price === undefined ||
        !updatedBook.category
    ) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    books[index] = {
        id: id,
        ...updatedBook
    };

    res.json({
        message: 'Book updated successfully',
        book: books[index]
    });
});

// DELETE book
app.delete('/books/:id', (req, res) => {
    const id = Number(req.params.id);

    const index = books.findIndex(b => b.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Book not found' });
    }

    books.splice(index, 1);

    res.json({ message: 'Book deleted successfully' });
});

// Start server
app.listen(4000, () => {
    console.log('Express Server running at http://localhost:4000');
});
