import express from 'express'
import mongoose from 'mongoose'

import Student from '../models/Student.js'
import Course from '../models/Course.js';

const router=express.Router();

router.post('/courses',async(req,res)=>{
    const course=new Course(req.body)
    const course1=await course.save();
    res.json(course1);
})

router.put('/courses/:id',async(req,res)=>{
    const course=await Course.findByIdAndUpdate(req.params.id,req.body,{
        new: true,
        runValidators:true
    });
    res.json(course);
    
})


export default router;