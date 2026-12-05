const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema({
  customId: { type: String, unique: true, index: true },
  title: { type: String, required: true },
  subjectCode: { type: String, required: true },
  subjectName: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['Lecture Notes', 'Lab Manual', 'Question Bank', 'Reference Book', 'External Link'],
    required: true
  },
  fileType: { type: String, default: 'PDF' },
  fileSize: { type: String, default: '2.5 MB' },
  author: { type: String, default: 'Department Faculty' },
  uploadDate: { type: String, default: () => new Date().toISOString().split('T')[0] },
  downloadsCount: { type: Number, default: 0 },
  bookmarked: { type: Boolean, default: false },
  url: { type: String, default: '#' },
  description: { type: String, default: '' }
}, {
  timestamps: true
});

module.exports = mongoose.model('Resource', ResourceSchema);
