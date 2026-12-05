const mongoose = require('mongoose');

const SubjectMarkSchema = new mongoose.Schema({
  code: { type: String, required: true },
  name: { type: String, required: true },
  credits: { type: Number, required: true },
  ia1: { type: Number, default: 0 },
  ia2: { type: Number, default: 0 },
  assignment: { type: Number, default: 0 },
  endSem: { type: Number, default: 0 },
  totalMarks: { type: Number, default: 0 },
  grade: { type: String, default: 'A' },
  gradePoint: { type: Number, default: 8 },
  remarks: { type: String, default: '' }
});

const SemesterHistorySchema = new mongoose.Schema({
  semester: { type: String, required: true },
  sgpa: { type: Number, required: true },
  credits: { type: Number, required: true },
  passed: { type: Boolean, default: true }
});

const MarkSchema = new mongoose.Schema({
  studentRollNumber: { type: String, required: true, unique: true, index: true },
  currentSemester: { type: Number, default: 6 },
  sgpa: { type: Number, default: 9.00 },
  cgpa: { type: Number, default: 8.74 },
  totalCredits: { type: Number, default: 22 },
  rankInClass: { type: Number, default: 4 },
  classSize: { type: Number, default: 120 },
  subjects: [SubjectMarkSchema],
  semesterHistory: [SemesterHistorySchema]
}, {
  timestamps: true
});

module.exports = mongoose.model('Mark', MarkSchema);
