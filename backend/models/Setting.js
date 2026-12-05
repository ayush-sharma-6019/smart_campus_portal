const mongoose = require('mongoose');

const SettingSchema = new mongoose.Schema({
  minAttendancePercent: { type: Number, default: 75 },
  earlyPaymentDiscountPercent: { type: Number, default: 5 },
  twoSemesterDiscountPercent: { type: Number, default: 8 },
  fourSemesterDiscountPercent: { type: Number, default: 12 },
  currencySymbol: { type: String, default: '₹' },
  semesterFeeAmount: { type: Number, default: 75000 },
  academicYear: { type: String, default: '2025-2026' },
  currentSemesterName: { type: String, default: 'Semester 6 (Spring 2026)' },
  gradingScale: [{
    grade: { type: String, required: true },
    minMarks: { type: Number, required: true },
    points: { type: Number, required: true },
    description: { type: String }
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Setting', SettingSchema);
