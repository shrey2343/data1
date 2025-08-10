import express from "express";
import sequelize from "./db.js";
import Author from "./models/author.js";
import Book from "./models/book.js";
import AuthorBook from "./models/AuthorBook.js";

const app = express();
app.use(express.json());

// Associations
Author.belongsToMany(Book, { through: AuthorBook, foreignKey: "authorId" });
Book.belongsToMany(Author, { through: AuthorBook, foreignKey: "bookId" });

await sequelize.sync({ force: false });

// Author CRUD
app.post("/authors", async (req, res) => {
  const author = await Author.create(req.body);
  res.status(201).json(author);
});

app.get("/authors", async (req, res) => {
  const authors = await Author.findAll();
  res.json(authors);
});

app.get("/authors/:id", async (req, res) => {
  const author = await Author.findByPk(req.params.id, { include: Book });
  if (!author) return res.status(404).send("Author not found");
  res.json(author);
});

app.put("/authors/:id", async (req, res) => {
  const author = await Author.findByPk(req.params.id);
  if (!author) return res.status(404).send("Not found");
  await author.update(req.body);
  res.json(author);
});

app.delete("/authors/:id", async (req, res) => {
  const author = await Author.findByPk(req.params.id);
  if (!author) return res.status(404).send("Not found");
  await author.destroy();
  res.sendStatus(204);
});

// Book CRUD
app.post("/books", async (req, res) => {
  const book = await Book.create(req.body);
  res.status(201).json(book);
});

app.get("/books", async (req, res) => {
  const books = await Book.findAll();
  res.json(books);
});

app.get("/books/:id", async (req, res) => {
  const book = await Book.findByPk(req.params.id, { include: Author });
  if (!book) return res.status(404).send("Book not found");
  res.json(book);
});

app.put("/books/:id", async (req, res) => {
  const book = await Book.findByPk(req.params.id);
  if (!book) return res.status(404).send("Not found");
  await book.update(req.body);
  res.json(book);
});

app.delete("/books/:id", async (req, res) => {
  const book = await Book.findByPk(req.params.id);
  if (!book) return res.status(404).send("Not found");
  await book.destroy();
  res.sendStatus(204);
});

// Association
app.post("/assign-book", async (req, res) => {
  const { authorId, bookIds } = req.body;
  const author = await Author.findByPk(authorId);
  const books = await Book.findAll({ where: { id: bookIds } });

  if (!author || books.length === 0) return res.status(404).send("Invalid IDs");
  await author.addBooks(books);
  res.send("Assigned successfully");
});

app.get("/authors/:id/books", async (req, res) => {
  const author = await Author.findByPk(req.params.id, { include: Book });
  if (!author) return res.status(404).send("Not found");
  res.json(author.Books);
});

app.get("/books/:id/authors", async (req, res) => {
  const book = await Book.findByPk(req.params.id, { include: Author });
  if (!book) return res.status(404).send("Not found");
  res.json(book.Authors);
});

app.delete("/unassign-book", async (req, res) => {
  const { authorId, bookId } = req.body;
  const author = await Author.findByPk(authorId);
  const book = await Book.findByPk(bookId);

  if (!author || !book) return res.status(404).send("Invalid IDs");
  await author.removeBook(book);
  res.send("Unassigned");
});

// Start
app.listen(3000, () => {
  console.log("📚 Author-Book API running on port 3000");
});
