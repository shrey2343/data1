import express from 'express'
import mongoose from 'mongoose'

import Student from '../models/Student.js'
import Profile from '../models/Profile.js'

const router=express.Router();

router.post('/profiles',async(req,res)=>{
    const profile=new Profile(req.body)
    const profile1=await profile.save();
    const user=Student.findByIdAndUpdate(profile.student)
    res.json(profile1);
})

router.get('/profiles',async(req,res)=>{
    const profile=await Profile.find().populate('student');
    res.json(profile);
})

router.put('/profile/:id',async(req,res)=>{
    const profile=await Profile.findByIdAndUpdate(req.params.id,req.body,{
        new: true,
        runValidators:true
    });
    res.json(profile);
    
})

export default router;