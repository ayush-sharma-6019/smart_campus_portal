const mongoose = require('mongoose');

const AnnouncementSchema = new mongoose.Schema({
  customId: { type: String, unique: true, index: true },
  title: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['Academic', 'Examination', 'Events', 'General'],
    default: 'General'
  },
  date: { type: String, default: () => new Date().toISOString().split('T')[0] },
  urgency: { type: String, enum: ['Normal', 'Important'], default: 'Normal' },
  pinned: { type: Boolean, default: false },
  author: { type: String, default: 'Office of the Dean' },
  read: { type: Boolean, default: false },
  summary: { type: String, required: true },
  content: { type: String, required: true }
}, {
  timestamps: true
});

module.exports = mongoose.model('Announcement', AnnouncementSchema);
