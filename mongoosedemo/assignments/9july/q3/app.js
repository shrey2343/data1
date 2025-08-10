import express from 'express';
import mongoose from 'mongoose';
import Patient from './models/patient';
import MedicalRecord from './models/medicalrecord';

const app = express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/newdb').then(() => {
  console.log('database connected');
}).catch((err) => {
  console.log('Error in connection');
});

app.post("/patients", async (req, res) => {
  try {
    const patient = new Patient(req.body);
    const patient1 = await patient.save();
    res.status(201).send(patient1);
  } catch (error) {
    res.status(400).send(error);
  }
});
app.post("/medicalrecords", async (req, res) => {
  try {
    const medicalRecord = new MedicalRecord(req.body);
    const medicalRecord1 = await medicalRecord.save();
    res.status(201).send(medicalRecord1);
  } catch (error) {
    res.status(400).send(error);
  }
}); 
app.get("/patients", async (req, res) => {
  try {
    const patients = await Patient.find().populate('medicalRecord');
    res.status(200).send(patients);
  } catch (error) {
    res.status(400).send(error);
  }
});
app.get("/medicalrecords", async (req, res) => {
  try {
    const medicalRecords = await MedicalRecord.find().populate('patient');
    res.status(200).send(medicalRecords);
  } catch (error) {
    res.status(400).send(error);
  }
});
app.get("/patients/:id", async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id).populate('medicalrecord');
    if (!patient) {
      return res.status(404).send();
    }
    res.send(patient);
  } catch (error) {
    res.status(500).send(error);
  }
});
app.get("/medicalrecords/:id", async (req, res) => {
  try {
    const medicalRecord = await MedicalRecord.findById(req.params.id).populate('patient');
    if (!medicalRecord) {
      return res.status(404).send();
    }
    res.send(medicalRecord);
  } catch (error) {
    res.status(500).send(error);
  }
});
app.put("/patients/:id", async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!patient) {
      return res.status(404).send();
    }
    res.send(patient);
  } catch (error) {
    res.status(400).send(error);
  }
}); 
app.put("/medicalrecords/:id", async (req, res) => {
  try {
    const medicalRecord = await MedicalRecord.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!medicalRecord) {
      return res.status(404).send();
    }
    res.send(medicalRecord);
  } catch (error) {
    res.status(400).send(error);
  }
});
app.delete("/patients/:id", async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (!patient) {
      return res.status(404).send();
    }
    res.send(patient);
  } catch (error) {
    res.status(500).send(error);
  }
}); 
app.delete("/medicalrecords/:id", async (req, res) => {
  try {
    const medicalRecord = await MedicalRecord.findByIdAndDelete(req.params.id);
    if (!medicalRecord) {
      return res.status(404).send();
    }
    res.send(medicalRecord);
  } catch (error) {
    res.status(500).send(error);
  }
});
app.listen(3000, () => {
  console.log('Server started');
});