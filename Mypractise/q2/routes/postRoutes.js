import mongoose from "mongoose";
import express from "express";
import Post from "../models/post.js";

const router = express.Router();

router.post('/addpost',async(req,res)=>{
    try{
        const post = new Post(req.body);
        const post1 = await post.save();
        res.json(post1);
    }catch(err){
        console.log(err+"Failed to create post");
    }
});

router.get('/getposts',async(req,res)=>{
    try{
        const posts = await Post.find().populate('user');
        res.json(posts);
    }catch(err){
        console.log(err+"Cannot find posts");
    }
});

router.get('/getposts/:id',async(req,res)=>{
    try{
        const post = await Post.findById(req.params.id).populate('user');
        res.json(post);
    }catch(err){
        console.log(err+"Cannot find post");
    }
});

router.delete('/removepost/:id',async(req,res)=>{
    try{
        const post = await Post.findByIdAndDelete(req.params.id);
        if(!post){
            console.log("Post not found");
        }else{
            res.send("Post deleted");
        }
    }catch(err){
        console.log("Error occurred while deleting post");
    }
}   );

router.put('/updatepost/:id',async(req,res)=>{
    try{
        const post = await Post.findByIdAndUpdate(req.params.id, req.body, {new: true});
        res.json(post);
    }catch(err){
        console.log(err+"Cannot update post");
    }
});

export default router;
