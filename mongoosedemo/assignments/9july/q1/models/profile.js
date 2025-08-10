import mongoose from 'mongoose';   

const profileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  email: { type: String, required: true, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: false});

const Profile = mongoose.model('Profile', profileSchema);

export default Profile;
