import { Router } from "express";
import Doctor from '../models/doctor.js'
import Patient from '../models/patient.js'
import Medicalrecord from '../models/medicalrecord.js';
import express from 'express';

const router = express.Router();

router.post('/addpatient',async(req,res)=>{
    try{
        const patient = new Patient(req.body);
        const patient1 = await patient.save();
        res.json(patient1);

    }
    catch(err){
        console.log(err+" cannot create");
        res.status(500).send(err.message);
    }
});

router.get('/patients', async (req, res) => {
  try {
    const patients = await Patient.find().populate('doctor');
    res.status(200).send(patients);
  } catch (err) {
    res.status(500).send("error is there");
  }
});
router.get('/patients/:id', async (req, res) => {
  try {
    const patients = await Patient.findById(req.params.id).populate();
    res.status(200).send(patients);
  } catch (err) {
    res.status(500).send("error is there");
  }
});
router.put('/patients/:id', async (req, res) => {
  try {
    const patients = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!patients) {
      return res.status(404).send("patient not found");
    }
    res.status(200).send(patients);
  } catch (err) {
    res.status(500).send("error is there");
  }
});
router.delete('/patients/:id', async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (!patient) {
      return res.status(404).send("patient not found");
    }
    res.status(200).send(patient);
  } catch (err) {
    res.status(500).send("error is there");
  }
});

export default router;