import express from 'express';
import mongoose from 'mongoose';
import Doctor from './models/doctor.js'
import Patient from './models/patient.js'
import Medicalrecord from './models/medicalrecord.js';

import doctorRoutes from './routes/doctorRoutes.js';
import patientRoutes from './routes/patientRoutes.js';
import medicalrecordRoutes from './routes/medicalrecordRoutes.js';

const app = express();
app.use(express.json());

app.use('/doctors', doctorRoutes);
app.use('/patients', patientRoutes);
app.use('/medicalrecords', medicalrecordRoutes);


mongoose.connect('mongodb://127.0.0.1:27017/examtest').then(()=>{
    console.log("Database connected");
}).catch((err)=>{
    console.log(err+"error in connection")
})


app.listen(3000,()=>{
    console.log("Server started")
})