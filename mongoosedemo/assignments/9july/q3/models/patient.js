import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
 name: { type: String, required: true },
   email: { type: String, required: true, unique: true },
   age: { type: Number, required: true },
   gender: { type: String, required: true },
   admissionDate: { type: Date, required: true },
   medicalrecord: { type: mongoose.Schema.Types.ObjectId, ref: 'MedicalRecord' },
})

const Patient = mongoose.model("Patient", patientSchema);

export default Patient;
