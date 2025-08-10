import mongoose from 'mongoose';


const postSchema = mongoose.Schema({
    title:{type:String},
    content:{type:String},
    user:{type:mongoose.Schema.Types.ObjectId,ref:'User'}
},
{
    timestamps:false
})

const Post = mongoose.model('Post',postSchema);

export default Post;
