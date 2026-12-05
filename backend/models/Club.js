const mongoose = require('mongoose');

const ClubSchema = new mongoose.Schema({
  customId: { type: String, unique: true, index: true },
  name: { type: String, required: true },
  category: { type: String, required: true },
  leadMentor: { type: String, default: 'Faculty Advisor' },
  studentLead: { type: String, default: 'Student President' },
  membersCount: { type: Number, default: 0 },
  isMember: { type: Boolean, default: false },
  iconBg: { type: String, default: 'bg-indigo-500' },
  image: { type: String, default: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600' },
  description: { type: String, required: true },
  activities: [{ type: String }],
  meetingSchedule: { type: String, default: 'Weekly on campus' },
  memberRollNumbers: [{ type: String }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Club', ClubSchema);
