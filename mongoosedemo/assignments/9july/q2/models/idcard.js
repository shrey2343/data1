import mongoose from 'mongoose';   

const idcardSchema = new mongoose.Schema({
  cardNumber   : { type: String, unique: true },
  issueDate    : { type: Date },
  expiryDate   : { type: Date },
  employee     : { type: mongoose.Schema.Types.ObjectId, ref: 'Employee' }
}, { timestamps: false });

const IDcard = mongoose.model('IDCard', idcardSchema);

export default IDcard;
