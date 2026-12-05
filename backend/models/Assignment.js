const mongoose = require('mongoose');

const SubmissionSchema = new mongoose.Schema({
  fileName: { type: String, required: true },
  fileSize: { type: String, default: '1.2 MB' },
  submittedAt: { type: String, default: () => new Date().toISOString() },
  notes: { type: String, default: '' }
});

const AssignmentSchema = new mongoose.Schema({
  customId: { type: String, unique: true, index: true },
  title: { type: String, required: true },
  subjectCode: { type: String, required: true },
  subjectName: { type: String, required: true },
  faculty: { type: String, required: true },
  deadline: { type: String, required: true },
  maxMarks: { type: Number, default: 20 },
  weightage: { type: String, default: '15% of Internal Grade' },
  status: { 
    type: String, 
    enum: ['Pending', 'Submitted', 'Late', 'Graded'],
    default: 'Pending'
  },
  instructions: { type: String, required: true },
  attachedFile: { type: String, default: '' },
  score: { type: Number },
  feedback: { type: String },
  submission: { type: SubmissionSchema, default: null }
}, {
  timestamps: true
});

module.exports = mongoose.model('Assignment', AssignmentSchema);
