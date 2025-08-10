import express from 'express';
import mongoose from 'mongoose';
import Author from './models/Author.js';
import Book from './models/Book.js';

const app = express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/newdb').then(() => {
  console.log('database connected');
}).catch((err) => {
  console.log('Error in connection');
});

app.post('/authors', async (req, res) => {
  try {
    const author = new Author(req.body);
    await author.save();
    res.status(201).json(author);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ➤ List all authors
app.get('/authors', async (req, res) => {
  try {
    const authors = await Author.find().populate('books');
    res.json(authors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ➤ Get author by ID with books
app.get('/authors/:id', async (req, res) => {
  try {
    const author = await Author.findById(req.params.id).populate('books');
    if (!author) return res.status(404).json({ message: 'Author not found' });
    res.json(author);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ➤ Update author
app.put('/authors/:id', async (req, res) => {
  try {
    const updated = await Author.findByIdAndUpdate(
      req.params.id, req.body, { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Author not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ➤ Delete author + remove from books
app.delete('/authors/:id', async (req, res) => {
  try {
    const authorId = req.params.id;
    const author = await Author.findById(authorId);
    if (!author) return res.status(404).json({ message: 'Author not found' });

    await Book.updateMany({ authors: authorId }, { $pull: { authors: authorId } });
    await Author.findByIdAndDelete(authorId);

    res.json({ message: 'Author deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/* ------------------------- BOOK ENDPOINTS ------------------------- */

// ➤ Create book
app.post('/books', async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ➤ List all books
app.get('/books', async (req, res) => {
  try {
    const books = await Book.find().populate('authors');
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ➤ Get book by ID with authors
app.get('/books/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate('authors');
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ➤ Update book
app.put('/books/:id', async (req, res) => {
  try {
    const updated = await Book.findByIdAndUpdate(
      req.params.id, req.body, { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Book not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ➤ Delete book + remove from authors
app.delete('/books/:id', async (req, res) => {
  try {
    const bookId = req.params.id;
    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: 'Book not found' });

    await Author.updateMany({ books: bookId }, { $pull: { books: bookId } });
    await Book.findByIdAndDelete(bookId);

    res.json({ message: 'Book deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/* ------------------------- ASSOCIATION ENDPOINTS ------------------------- */

// ➤ Assign book to author
app.post('/assign-book', async (req, res) => {
  try {
    const { authorId, bookId } = req.body;

    const author = await Author.findById(authorId);
    const book = await Book.findById(bookId);

    if (!author || !book) {
      return res.status(404).json({ message: 'Author or Book not found' });
    }

    if (!author.books.includes(bookId)) {
      author.books.push(bookId);
      await author.save();
    }

    if (!book.authors.includes(authorId)) {
      book.authors.push(authorId);
      await book.save();
    }

    res.json({ message: 'Book assigned to author successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ➤ Unassign book
app.delete('/unassign-book', async (req, res) => {
  try {
    const { authorId, bookId } = req.body;

    await Author.findByIdAndUpdate(authorId, { $pull: { books: bookId } });
    await Book.findByIdAndUpdate(bookId, { $pull: { authors: authorId } });

    res.json({ message: 'Book removed from author successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ➤ List all books by an author
app.get('/authors/:id/books', async (req, res) => {
  try {
    const author = await Author.findById(req.params.id).populate('books');
    if (!author) return res.status(404).json({ message: 'Author not found' });

    res.json({
      authorId: author._id,
      authorName: author.name,
      books: author.books
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ➤ List all authors of a book
app.get('/books/:id/authors', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate('authors');
    if (!book) return res.status(404).json({ message: 'Book not found' });

    res.json({
      bookId: book._id,
      bookTitle: book.title,
      authors: book.authors
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/* ------------------------- START SERVER ------------------------- */

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000 🚀');
});
