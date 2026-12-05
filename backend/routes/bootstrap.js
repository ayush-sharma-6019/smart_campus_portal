const express = require('express');
const router = express.Router();

const Student = require('../models/Student');
const Setting = require('../models/Setting');
const Announcement = require('../models/Announcement');
const Event = require('../models/Event');
const Club = require('../models/Club');
const LostFound = require('../models/LostFound');
const Resource = require('../models/Resource');
const Attendance = require('../models/Attendance');
const Fee = require('../models/Fee');
const Assignment = require('../models/Assignment');
const Mark = require('../models/Mark');
const Notification = require('../models/Notification');
const seedData = require('../seed/seedData');
const { getDBStatus } = require('../config/db');

// Helper to seed if database is empty
const seedDatabaseIfEmpty = async () => {
  const studentCount = await Student.countDocuments();
  if (studentCount === 0) {
    console.log('🌱 Database is empty. Seeding initial Smart Campus data into MongoDB...');
    await Student.create(seedData.student);
    await Setting.create(seedData.settings);
    await Announcement.insertMany(seedData.announcements);
    await Event.insertMany(seedData.events);
    await Club.insertMany(seedData.clubs);
    await LostFound.insertMany(seedData.lostAndFound);
    await Resource.insertMany(seedData.resources);
    await Attendance.create(seedData.attendance);
    await Fee.create(seedData.fees);
    await Assignment.insertMany(seedData.assignments);
    await Mark.create(seedData.marks);
    await Notification.insertMany(seedData.notifications);
    console.log('✅ MongoDB Database seeded successfully with initial records!');
  }
};

// GET /api/bootstrap - Fetch all portal data for the student
router.get('/', async (req, res) => {
  try {
    const dbStatus = getDBStatus();

    // If MongoDB is connected, ensure seeded and fetch from database
    if (dbStatus.connected) {
      await seedDatabaseIfEmpty();

      const [
        student,
        settings,
        announcements,
        events,
        clubs,
        lostAndFound,
        resources,
        attendance,
        fees,
        assignments,
        marks,
        notifications
      ] = await Promise.all([
        Student.findOne().lean(),
        Setting.findOne().lean(),
        Announcement.find().sort({ pinned: -1, createdAt: -1 }).lean(),
        Event.find().sort({ date: 1 }).lean(),
        Club.find().sort({ membersCount: -1 }).lean(),
        LostFound.find().sort({ createdAt: -1 }).lean(),
        Resource.find().sort({ uploadDate: -1 }).lean(),
        Attendance.findOne().lean(),
        Fee.findOne().lean(),
        Assignment.find().sort({ deadline: 1 }).lean(),
        Mark.findOne().lean(),
        Notification.find().sort({ createdAt: -1 }).lean()
      ]);

      // Normalize IDs (map customId to id for frontend compatibility)
      const normalize = (items) => (items || []).map(item => ({
        ...item,
        id: item.customId || item._id.toString()
      }));

      return res.json({
        success: true,
        source: 'mongodb',
        dbStatus,
        data: {
          student: student || seedData.student,
          settings: settings || seedData.settings,
          announcements: normalize(announcements),
          events: normalize(events),
          clubs: normalize(clubs),
          lostAndFound: normalize(lostAndFound),
          resources: normalize(resources),
          attendance: attendance || seedData.attendance,
          fees: fees || seedData.fees,
          assignments: normalize(assignments),
          marks: marks || seedData.marks,
          notifications: normalize(notifications)
        }
      });
    } else {
      // If MongoDB is not yet connected, return fallback seed data with clear dbStatus
      return res.json({
        success: true,
        source: 'fallback',
        dbStatus,
        data: seedData
      });
    }
  } catch (error) {
    console.error('Bootstrap error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve portal data from MongoDB',
      error: error.message
    });
  }
});

// POST /api/bootstrap/reset - Factory reset database
router.post('/reset', async (req, res) => {
  try {
    await Promise.all([
      Student.deleteMany({}),
      Setting.deleteMany({}),
      Announcement.deleteMany({}),
      Event.deleteMany({}),
      Club.deleteMany({}),
      LostFound.deleteMany({}),
      Resource.deleteMany({}),
      Attendance.deleteMany({}),
      Fee.deleteMany({}),
      Assignment.deleteMany({}),
      Mark.deleteMany({}),
      Notification.deleteMany({})
    ]);

    // Re-seed
    await seedDatabaseIfEmpty();

    res.json({
      success: true,
      message: 'MongoDB database factory reset and re-seeded successfully!'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
