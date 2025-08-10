import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    rollNumber: { type: Number, required: true, unique: true },
    marks: { type: Number, required: true },
    grade: { type: String },
    isPassed: { type: Boolean, required: true }
}, { timestamps: false });

const Student = mongoose.model('Student', studentSchema);

export default Student;
