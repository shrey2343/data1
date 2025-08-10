import { Router } from "express";
import Doctor from '../models/doctor.js'
import Patient from '../models/patient.js'
import Medicalrecord from '../models/medicalrecord.js';
import express from 'express';

const router = express.Router();

router.post('/adddoctor',async(req,res)=>{
    try{
        const doctor = new Doctor(req.body);
        const doctor1 = await doctor.save();
        res.json(doctor1);

    }
    catch(err){
        console.log(err+"cannot create")

    }
})
router.put('/doctors/:id', async (req, res) => {
  try {
    const doctors = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!doctors) {
      return res.status(404).send("doctor not found");
    }
    res.status(200).send(doctors);
  } catch (err) {
    res.status(500).send("error is there");
  }
});
router.get('/doctors', async (req, res) => {
  try {
    const doctors = await Doctor.find().populate('patient');
    res.status(200).send(doctors);
  } catch (err) {
    res.status(500).send("error is there");
  }
});
router.get('/doctors/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).populate();
    res.status(200).send(doctor);
  } catch (err) {
    res.status(500).send("error is there");
  }
});

export default router;