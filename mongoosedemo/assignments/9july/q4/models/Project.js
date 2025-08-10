// models/Project.js
import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  deadline: { type: String, required: true },
  employees: [  // ✅ use lowercase
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Employee',
      required: true
    }
  ]
}, {
  timestamps: false
});

export default mongoose.model('Project', projectSchema);
