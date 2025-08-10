import mongoose from 'mongoose';

const userSchema = mongoose.Schema({
    username:{type:String},
    password:{type:String}
},{
    timestamps:false,
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
})

userSchema.virtual('posts',{
    ref:"Post",
    localField:"_id",
    foreignField:"user"
})

const User = mongoose.model("User",userSchema);

export default User;