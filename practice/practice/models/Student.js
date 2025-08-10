import mongoose from "mongoose";

const studentSchema=new mongoose.Schema({
    name:{
        type:String,
        min:2,
        max:20,
        required:true
    },
    email:{
        type:String,
        match: /^\S+@\S+\.\S+$/,
        required:true
    },
    profile:{type:mongoose.Schema.Types.ObjectId,ref:'Profile'},
    department:{type:mongoose.Schema.Types.ObjectId,ref:'Department'},
    course:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Course'
    }]
},
{
    timestamps:false
})
const Student=mongoose.model('Student',studentSchema)

export default Student;