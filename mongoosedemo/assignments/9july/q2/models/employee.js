import mongoose from 'mongoose';   

const employeeSchema = new mongoose.Schema({
  name         : { type: String },
  email        : { type: String},
  designation  : { type: String },
  joiningDate  : { type: Date},
  idcard       : { type: mongoose.Schema.Types.ObjectId, ref: 'IDCard'}
}, { timestamps: false});

const Employee = mongoose.model('Employee', employeeSchema);

export default Employee;

