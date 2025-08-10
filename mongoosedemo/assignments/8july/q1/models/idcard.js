
import mongoose from "mongoose";
const idcardSchema = new mongoose.Schema({

  number: {
    type: String,
   required : true
  },
  issueDate: {
    type: String,
    required : true
  },
  expiryDate: {
    type: String,
     required : true
  },
  employee: { type: mongoose.Schema.Types.ObjectId, ref: "Employee" }
}, {
  timestamps: false
});

const IDcard = mongoose.model("IDcard", idcardSchema);

export default IDcard;