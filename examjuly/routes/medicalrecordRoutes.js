import { Router } from "express";
import Doctor from '../models/doctor.js'
import Patient from '../models/patient.js'
import Medicalrecord from '../models/medicalrecord.js';
import express from 'express';

const router = express.Router();
router.post('/addrecord/:id',async(req,res)=>{
    try{
        const record = new Medicalrecord({ ...req.body, patient: req.params.id });
        const record1 = await record.save();
        res.json(record1);
    }
    catch(err){
        console.log(err+" cannot create");
        res.status(500).send(err.message);
    }
});
router.get('/records/:id', async (req, res) => {
  try {
    const records = await Medicalrecord.find({ patient: req.params.id }).populate('patient');
    res.status(200).send(records);
  } catch (err) {
    res.status(500).send("error is there");
  }
});

router.put('/records/:id', async (req, res) => {
  try {
    const records = await Medicalrecord.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!records) {
      return res.status(404).send("record not found");
    }
    res.status(200).send(records);
  } catch (err) {
    res.status(500).send("error is there");
  }
});
router.delete('/records/:id', async (req, res) => {
  try {
    const records = await Medicalrecord.findByIdAndDelete(req.params.id);
    if (!records) {
      return res.status(404).send("record not found");
    }
    res.status(200).send(records);
  } catch (err) {
    res.status(500).send("error is there");
  }
});

export default router;