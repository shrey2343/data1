import mongoose from 'mongoose';

const medicalrecordSchema= mongoose.Schema({
    bloodgroup:{type:String},
    allergies:{type:String},
    patient:{type:mongoose.Schema.Types.ObjectId,ref:'Patient',uniqueKey:true}

},{
    timestamps:false
   });



const Medicalrecord = mongoose.model('Medicalrecord',medicalrecordSchema);
export default Medicalrecord;