import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema({
    dname: {
        type: String,
        min: 2,
        max: 20,
        required: true
    }
},
{
    timestamps: false
});

departmentSchema.virtual('student', {
    ref: "Student",
    localField: "_id",
    foreignField: "department"
});

const Department = mongoose.model('Department', departmentSchema);

export default Department;