const mongoose = require('mongoose');

const AttendanceSubjectSchema = new mongoose.Schema({
  code: { type: String, required: true },
  name: { type: String, required: true },
  faculty: { type: String, required: true },
  conducted: { type: Number, default: 0 },
  attended: { type: Number, default: 0 },
  absent: { type: Number, default: 0 },
  leaves: { type: Number, default: 0 },
  percentage: { type: Number, default: 0 },
  status: { type: String, default: 'Good' }
});

const CalendarDaySchema = new mongoose.Schema({
  day: { type: Number, required: true },
  date: { type: String, required: true },
  status: { type: String, required: true },
  dayName: { type: String, default: '' },
  desc: { type: String, default: '' },
  periods: [{
    subject: { type: String },
    status: { type: String }
  }]
});

const LeaveRequestSchema = new mongoose.Schema({
  id: { type: String, required: true },
  date: { type: String, required: true },
  type: { type: String, required: true },
  reason: { type: String, required: true },
  status: { type: String, default: 'Submitted (Pending Review)' },
  approvedBy: { type: String, default: 'Head of Department' },
  days: { type: Number, default: 1 }
});

const AttendanceSchema = new mongoose.Schema({
  studentRollNumber: { type: String, required: true, unique: true, index: true },
  overallPercentage: { type: Number, default: 82.4 },
  totalClassesConducted: { type: Number, default: 160 },
  totalClassesAttended: { type: Number, default: 132 },
  totalClassesAbsent: { type: Number, default: 21 },
  totalLeavesApproved: { type: Number, default: 7 },
  subjects: [AttendanceSubjectSchema],
  calendar: [CalendarDaySchema],
  leaveRequests: [LeaveRequestSchema]
}, {
  timestamps: true
});

module.exports = mongoose.model('Attendance', AttendanceSchema);
