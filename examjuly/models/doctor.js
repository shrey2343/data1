import mongoose from 'mongoose';

const doctorSchema= mongoose.Schema({
    name:{type:String},
    specialization:{type:String},
    patient:{type:mongoose.Schema.Types.ObjectId,ref:'Patient'}

},{
    timestamps:false,
    toJSON:{virtuals:true},
    toObjectID:{virtuals:true}

});

doctorSchema.virtual('patients',{
    ref:'patient',
localField:'_id',
foreignField:'doctor'
})

const Doctor = mongoose.model('Doctor',doctorSchema);
export default Doctor;