// 2.
//  Library Book System
// Scenario:
// Create an API for managing books in a local library using an array.

// let books = [
//   { id: 101, title: "Atomic Habits", author: "James Clear", available: true },
//   { id: 102, title: "The Alchemist", author: "Paulo Coelho", available: true }
// ];
// Requirements:
// GET /books → List all books.

// GET /books/:id → Get book details by ID.

// POST /books → Add a new book.

// PATCH /books/:id → Update book availability or title.

// DELETE /books/:id → Remove a book.

import express from "express";

const app = express();

let books = [
  { id: 101, title: "Atomic Habits", author: "James Clear", available: true },
  { id: 102, title: "The Alchemist", author: "Paulo Coelho", available: true }
];

// GET /books → List all books.
// DELETE /books/:id → Remove a book.

app.use(express.json())

app.get("/allbooks", (req, res)=>{
    res.status(200).json(books);
})

// GET /books/:id → Get book details by ID.
app.get("/book/:id", (req, res)=>{
    let id = Number(req.params.id);
    let book = books.filter(book=>book.id===id)
    if(book.length<1){
        res.status(404).send("book not found");
    }else{
        res.status(200).json(book)
    }
})

// POST /books → Add a new book.

app.post("/addbook", (req, res)=>{
    let id = req.body.id;
    let title = req.body.title;
    let author = req.body.author;
    let available = req.body.available;

    // let newBook = req.body;
    // console.log(newBook);
    console.log(id);
    
    books.push({id, title, author, available});
    console.log("book added");
    res.status(200).send("book added");
})

// PATCH /books/:id → Update book availability or title.

app.patch("/updatebook/:id", (req, res)=>{
    let id = Number(req.params.id);
    let idx = books.findIndex(book=>book.id===id)
    console.log(id);
    
    if(idx==-1){
        console.log("book not found");
        res.status(404).send("book not found");
    }else{
        let title = req.body.title;
        let author = req.body.author;
        let available = req.body.available;
        // if(title!==undefined)book.title = title;
        // if(author!==undefined)book.author = author;
        // if(available!==undefined)book.available = available;
        let newBook = {id,title, author, available}
        books.splice(idx, 1, newBook)
        res.json(newBook)
        console.log("book updated");
    }
})

app.delete("/deletebook/:id", (req, res)=>{
    let id = Number(req.params.id);
    let idx = books.findIndex(book=>book.id === id)
    if(idx==-1){
        console.log("book not found");
        res.status(404).send("book not found");
    }else{
        books.splice(idx,1);
        console.log("book deleted");
        res.status(200).send("book deleted");
    }
})


app.listen(8000)
