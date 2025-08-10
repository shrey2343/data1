
import mongoose from "mongoose";
const patientSchema = new mongoose.Schema({
   name : {
        type : String,
        required : true
    },
    age : {
        type : String,
        required : true
    },
    gender : {
        type : String,
        required : true
    },
    admitDate : {
        type : String,
        required : true
    } 
},{
    timestamps : false
})
const Patient = mongoose.model("Patient", patientSchema);

export default Patient;
