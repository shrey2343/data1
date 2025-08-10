import express from 'express'
import mongoose from 'mongoose'

import Student from '../models/Student.js'
import Department from '../models/Department.js';

const router=express.Router();

router.post('/departments',async(req,res)=>{
    const dept=new Department(req.body)
    const dept1=await dept.save();
    res.json(dept1);
})

router.put('/departments/:id',async(req,res)=>{
    const dept=await Department.findByIdAndUpdate(req.params.id,req.body,{
        new: true,
        runValidators:true
    });
    res.json(dept);
    
})

export default router;