import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true }
 
},
{
  timestamps: false,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

userSchema.virtual("posts", {
  ref: "Post",
  localField: "_id",
  foreignField: "user"
});

const User = mongoose.model("User", userSchema);

export default User;
