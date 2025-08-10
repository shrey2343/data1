import express from 'express'
import mongoose from 'mongoose'
import Book from './models/book.js';

const app=express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/assignmentOnMongoDB').then(()=>{
    console.log("database connected");
}).catch((err)=>{
    console.log("error in connection");
});

app.post('/books',async(req,res)=>{
    try{
        const books=new Book(req.body);
        const book=await books.save();
        res.status(201).json(book);
    }catch(err){
        res.status(500).send("error is there");
    }
})



app.get('/books',async(req,res)=>{
    try{
        const books=await Book.find();
        res.json(books);
    }catch(err){
        res.status(500).send("error is there");
    }
})

app.get('/books/:id',async(req,res)=>{
    try{
        const books=await Book.findById(req.params.id);
        res.json(books);

    }catch(err){
        res.status(500).send("error is there");
    }
})
app.get('/book/:author', async (req, res) => {
    try {
        const book = await Book.findOne({ author: req.params.author });
        if (!book) {
            return res.status(404).json({ error: "book not found" });
        }
        res.json(book);
    } catch (err) {
        console.log(err); 
        res.status(500).send("error is there");
    }
});


app.get('/books/after/2015', async (req, res) => {
    try {
        const books = await Book.find({ publishedYear: { $gt: 2015 } }); 
        res.json(books);
    } catch (err) {
        console.log(err);
        res.status(500).send("error is there");
    }
});




app.put('/books/:id',async(req,res)=>{
    try{
        const book=await Book.findByIdAndUpdate(req.params.id,req.body,{
            new:true,
            runValidators:true
        })
        res.json(book);

    }catch(err){
        res.status(500).send("error is there");
    }
});

app.put('/books/genre/:author',async(req,res)=>{
    try{
        const book=await Book.updateMany(
            {author:req.params.author},
            {$set: {genre:req.body.genre}}
        );
        res.json(book);

    }catch(err){
        console.log(err);
        res.status(500).send("error is there");
    }
})



app.delete('/books/:title',async(req,res)=>{
    try{
        const book=await Book.findOneAndDelete({title:req.params.title});
        res.send("deleted");
    }catch(err){
        res.status(500).send("error is there");
    }
})

app.delete('/books/delete/before/2020', async (req, res) => {
    try {
        const books = await Book.deleteMany({ publishedYear: { $lt: 2020 } }); 
        res.json("deleted successfully");
    } catch (err) {
        console.log(err);
        res.status(500).send("error is there");
    }
});

app.listen(3000,()=>{
    console.log("server started");
});
