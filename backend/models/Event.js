const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  customId: { type: String, unique: true, index: true },
  title: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['Technical', 'Workshop', 'Cultural', 'Sports', 'Other'],
    default: 'Technical'
  },
  date: { type: String, required: true },
  time: { type: String, default: '10:00 AM - 04:00 PM' },
  venue: { type: String, required: true },
  organizer: { type: String, required: true },
  capacity: { type: Number, default: 100 },
  registeredCount: { type: Number, default: 0 },
  isRegistered: { type: Boolean, default: false },
  image: { type: String, default: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600' },
  description: { type: String, required: true },
  registeredStudents: [{ type: String }] // Student roll numbers
}, {
  timestamps: true
});

module.exports = mongoose.model('Event', EventSchema);
