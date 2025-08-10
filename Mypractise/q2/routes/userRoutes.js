import mongoose from "mongoose";
import express from "express";
// import Post from "./models/post.js";
import User from "../models/user.js";

const router = express.Router();

router.post('/adduser',async(req,res)=>{
    try{
        const user = new User(req.body);
        const user1 = await user.save();
        res.json(user1);
    }catch(err){
        console.log(err+"Failed to create user");
    }
});

router.get('/getusers',async(req,res)=>{
    try{
        const users = await User.find().sort({username:1});
        res.json(users);
    }catch(err){
        console.log(err+"Cannot find users");
    }
});

router.get('/getusers/:id',async(req,res)=>{
    try{
        const user = await User.findById(req.params.id);
        res.json(user);
    }catch(err){
        console.log(err+"Cannot find user");
    }
});

router.delete('/removeuser/:id',async(req,res)=>{
    try{
        const user = await User.findByIdAndDelete(req.params.id);
        if(!user){
            console.log("User not found");
        }else{
            res.send("User deleted");
        }
    }catch(err){
        console.log("Error occurred while deleting user");
    }
});

router.put('/updateuser/:id',async(req,res)=>{
    try{
        const user = await User.findByIdAndUpdate(req.params.id, req.body, {new: true});
        res.json(user);
    }catch(err){
        console.log(err+"Cannot update user");
    }
});

export default router;
