const mongoose = require('mongoose');

const LostFoundSchema = new mongoose.Schema({
  customId: { type: String, unique: true, index: true },
  title: { type: String, required: true },
  type: { type: String, enum: ['Lost', 'Found'], required: true },
  category: { 
    type: String, 
    enum: ['Electronics', 'ID Cards', 'Books', 'Accessories', 'Other'],
    default: 'Other'
  },
  location: { type: String, required: true },
  date: { type: String, default: () => new Date().toISOString().split('T')[0] },
  time: { type: String, default: '12:00 PM' },
  status: { type: String, enum: ['Open', 'Claimed', 'Resolved'], default: 'Open' },
  description: { type: String, default: '' },
  contactName: { type: String, required: true },
  contactInfo: { type: String, required: true },
  image: { type: String, default: 'https://images.unsplash.com/photo-1585336261026-7f415dcba957?auto=format&fit=crop&q=80&w=400' }
}, {
  timestamps: true
});

module.exports = mongoose.model('LostFound', LostFoundSchema);
