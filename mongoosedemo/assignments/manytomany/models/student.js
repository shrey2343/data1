import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    
  },
  age: {
    type: Number,
   
  },
  departments: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department'
  }]
});

const Student = mongoose.model('Student', studentSchema);

export default Student;
