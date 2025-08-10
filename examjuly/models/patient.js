import mongoose from 'mongoose';

const patientSchema= mongoose.Schema({
    name:{type:String},
    age:{type:String},
    doctor:{type:mongoose.Schema.Types.ObjectId,ref:'Doctor'},
    medicalrecord:{type:mongoose.Schema.Types.ObjectId,ref:'Medicalrecord'}

},{
    timestamps:false

});



const Patient = mongoose.model('Patient',patientSchema);
export default Patient;