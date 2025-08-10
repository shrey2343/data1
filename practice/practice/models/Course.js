import mongoose from "mongoose";

const courseSchema=mongoose.Schema({
    cname:{
        type:String,
        min:2,
        max:20,
        required:true
    },
    student:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Student'
    }]
})
const Course=mongoose.model('Course',courseSchema);

export default Course;