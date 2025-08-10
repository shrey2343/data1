import mongoose from "mongoose";

const profileSchema=new mongoose.Schema({
    bio:{
        type:String,
        min:2,
        max:20,
        required:true
    },
    student:{type:mongoose.Schema.Types.ObjectId,ref:'Student',required:true,unique:true}
},
{
    timestamps:false
})
const Profile=mongoose.model('Profile',profileSchema)

export default Profile;