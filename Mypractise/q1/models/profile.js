import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
    name: { type:String},
    age: {type:Number},
    user:{type:mongoose.Schema.Types.ObjectId,ref:'User',unique:true}

},{
    timestamps:false
})

const Profile=mongoose.model('Profile',profileSchema);

export default Profile;