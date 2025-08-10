import express from 'express';
import mongoose from 'mongoose';
import Patient from './models/patient.js';
import Record from './models/Record.js';

const app = express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/massociation').then(() => {
  console.log('database connected');
}).catch((err) => {
  console.log('Error in connection');
});


app.get('/patients', async (req,res)=>{
    try{
        const patients = await Patient.find();
    res.json(patients);
    }catch(err){
        res.status(500).send("Server Error!");
    }
})
app.get('/records', async (req,res)=>{
    try{
        const records = await Record.find();
        res.json(records);
    }catch(err){
        res.status(500).send("Server Error!");
    }
})

app.post('/patients', async (req, res) => {
    try {
        const patient = new Patient(req.body);
        const patient1 = await patient.save();
        res.json(patient1);
    } catch (err) {
        res.status(500).send("Server Error!");
    }
})

app.post('/records', async (req, res) => {
    try {
        const record = new Record(req.body);
        const record1 = await record.save();
        res.json(record1);
    } catch (err) {
        res.status(500).send("Server Error!");
    }
})

app.get('/patients/:id', async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);
        res.json(patient);
    } catch (err) {
        res.status(500).send("Server Error!");
    }
})

app.get('/records/:id', async (req, res) => {
    try {
        const record = await Record.findById(req.params.id);
        res.json(record);
    } catch (err) {
        res.status(500).send("Server Error!");
    }
})

app.put('/patients/:id', async (req, res) => {
    const patient = new Patient(req.body);
    try {
        const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
        });
        if (!patient) {
            return res.status(404).send("Patient not found");
        }
    } catch (err) {
        console.error("Update Error:", err);
        res.status(500).send("SERVER ERROR !");
    }
});

app.put('/records/:id', async (req, res) => {
    const record = new Record(req.body);
    try {
        const record = await Record.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
        });
        if (!record) {
            return res.status(404).send("Record not found");
        }
        res.json(record);
    } catch (err) {
        console.error("Update Error:", err);
        res.status(500).send("SERVER ERROR !");
    }
});

app.delete('/patients/:id', async (req,res)=>{
    try{
        const patients = await Patient.findByIdAndDelete(req.params.id);
        if(!patients){
            res.status(404).send("Patient Not Found");
        }
        res.send("Patient deleted");
    }catch(err){
        res.send("Server Error!");
    }
})
app.delete('/records/:id', async (req,res)=>{
    try{
        const records = await Record.findByIdAndDelete(req.params.id);
        if(!records){
            res.status(404).send("Record Not Found");
        }
        res.send("Record deleted");
    }catch(err){
        res.send("Server Error!");
    }
})  

app.listen(3000, () => {
    console.log("server started");
})