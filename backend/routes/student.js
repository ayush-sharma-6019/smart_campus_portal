const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// GET /api/student - Get student profile
router.get('/', async (req, res) => {
  try {
    const student = await Student.findOne();
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student profile not found' });
    }
    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PUT /api/student - Update student profile
router.put('/', async (req, res) => {
  try {
    const { name, rollNumber, course, semester, section, email, phone, mentor } = req.body;
    let student = await Student.findOne();

    if (!student) {
      student = new Student(req.body);
    } else {
      if (name) student.name = name;
      if (rollNumber) student.rollNumber = rollNumber;
      if (course) student.course = course;
      if (semester) student.semester = semester;
      if (section) student.section = section;
      if (email) student.email = email;
      if (phone) student.phone = phone;
      if (mentor) student.mentor = mentor;
    }

    await student.save();
    res.json({ success: true, data: student, message: 'Student profile updated in MongoDB!' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
