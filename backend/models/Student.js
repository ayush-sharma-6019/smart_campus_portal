const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNumber: { type: String, required: true, unique: true, index: true },
  course: { type: String, required: true },
  semester: { type: String, required: true },
  section: { type: String, default: 'Section A' },
  batch: { type: String, default: '2023 - 2027' },
  email: { type: String, required: true },
  phone: { type: String, default: '+91 98765 43210' },
  avatar: { type: String, default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250' },
  mentor: { type: String, default: 'Dr. Radhika Iyer (Associate Dean, CSE)' },
  mentorEmail: { type: String, default: 'radhika.iyer@apexuniv.edu' },
  hostel: { type: String, default: 'Hostel Block 3, Room 214' },
  bloodGroup: { type: String, default: 'O+' },
  academicStatus: { type: String, default: 'Active / Good Standing' },
  currentCGPA: { type: Number, default: 8.74 },
  totalCreditsEarned: { type: Number, default: 134 },
  totalCreditsRequired: { type: Number, default: 160 }
}, {
  timestamps: true
});

module.exports = mongoose.model('Student', StudentSchema);
