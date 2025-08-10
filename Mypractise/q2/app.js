import mongoose from "mongoose";
import express from "express";
import Post from "./models/post.js"
import User from "./models/user.js"
import userRoutes from './routes/userRoutes.js'
import postRoutes from './routes/postRoutes.js'

const app = express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/practise1').then(()=>{
    console.log("databse connected");
}).catch((err)=>{
    console.log(err+"error occured")
});

app.use('/users',userRoutes);
app.use('/posts',postRoutes);



app.listen(3000,()=>{
    console.log("Server started")
})