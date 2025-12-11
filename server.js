const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// MongoDB connection
// Replace 'mongodb://localhost:27017/booksdb' with your MongoDB connection string
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/booksdb';

mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

// Book Schema
const bookSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    details: {
        type: String,
        default: ''
    }
}, {
    timestamps: true
});

const Book = mongoose.model('Book', bookSchema);

// API Routes

// GET all books
app.get('/api/books', async (req, res) => {
    try {
        const books = await Book.find().sort({ createdAt: -1 });
        res.json(books);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch books', message: error.message });
    }
});

// GET single book by ID
app.get('/api/books/:id', async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ error: 'Book not found' });
        }
        res.json(book);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch book', message: error.message });
    }
});

// POST create new book
app.post('/api/books', async (req, res) => {
    try {
        const { name, author, details } = req.body;
        
        if (!name || !author) {
            return res.status(400).json({ error: 'Name and author are required' });
        }

        const book = new Book({
            name,
            author,
            details: details || ''
        });

        const savedBook = await book.save();
        res.status(201).json(savedBook);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create book', message: error.message });
    }
});

// PUT update book
app.put('/api/books/:id', async (req, res) => {
    try {
        const { name, author, details } = req.body;
        
        if (!name || !author) {
            return res.status(400).json({ error: 'Name and author are required' });
        }

        const book = await Book.findByIdAndUpdate(
            req.params.id,
            { name, author, details: details || '' },
            { new: true, runValidators: true }
        );

        if (!book) {
            return res.status(404).json({ error: 'Book not found' });
        }

        res.json(book);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update book', message: error.message });
    }
});

// DELETE book
app.delete('/api/books/:id', async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);
        
        if (!book) {
            return res.status(404).json({ error: 'Book not found' });
        }

        res.json({ message: 'Book deleted successfully', book });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete book', message: error.message });
    }
});

// Serve HTML files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/books', (req, res) => {
    res.sendFile(path.join(__dirname, 'books.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

