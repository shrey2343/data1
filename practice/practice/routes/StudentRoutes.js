import express from 'express'
import mongoose from 'mongoose'

import Student from '../models/Student.js'
import Profile from '../models/Profile.js'

const router=express.Router();

router.post('/students',async(req,res)=>{
    const student=new Student(req.body)
    const student1=await student.save();
    res.json(student1);
})

router.get('/students',async(req,res)=>{
    const student=await Student.find().populate('profile').populate('department').populate('course');
    res.json(student);
})

router.put('/students/:id',async(req,res)=>{
    const student=await Student.findByIdAndUpdate(req.params.id,req.body,{
        new: true,
        runValidators:true
    });
    res.json(student);
    
})

export default router;