
import mongoose from "mongoose";
const recordSchema = new mongoose.Schema({
   

    
    bloodGroup : {
        type : String,
        required : true
    },
    allergies : {
        type : String,
        required : true
    },
    diagnosis : {
        type : String,
        required : true
    },
    prescription :{
        type : String,
        required : true
    }
},{
    timestamps : false
})

const Record = mongoose.model("Record", recordSchema);

export default Record;
