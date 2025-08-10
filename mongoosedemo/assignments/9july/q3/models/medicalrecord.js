import mongoose from "mongoose";

const medicalrecordSchema = new mongoose.Schema({
 bloodGroup    : { type: String, required: true },
 allergies     : { type: String, required: true },
 diagnosis     : { type: String, required: true },
 prescription  : { type: String, required: true },

  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
});

const MedicalRecord = mongoose.model("MedicalRecord", medicalrecordSchema);

export default MedicalRecord;
