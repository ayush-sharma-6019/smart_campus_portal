const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');

// GET /api/attendance - Get attendance records
router.get('/', async (req, res) => {
  try {
    const attendance = await Attendance.findOne();
    if (!attendance) {
      return res.status(404).json({ success: false, message: 'Attendance records not found' });
    }
    res.json({ success: true, data: attendance });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/attendance/leave - Submit regularization / leave application
router.post('/leave', async (req, res) => {
  try {
    const { type, date, days, reason, approvedBy } = req.body;
    if (!reason) {
      return res.status(400).json({ success: false, message: 'Reason is required' });
    }

    const attendance = await Attendance.findOne();
    if (!attendance) {
      return res.status(404).json({ success: false, message: 'Attendance records not found' });
    }

    const newLeave = {
      id: 'lvr-' + Date.now(),
      date: date || new Date().toISOString().split('T')[0],
      type: type || 'Duty Leave',
      reason: reason.trim(),
      status: 'Submitted (Pending Review)',
      approvedBy: approvedBy || 'Head of Department (CSE)',
      days: Number(days) || 1
    };

    attendance.leaveRequests.unshift(newLeave);
    await attendance.save();

    res.status(201).json({
      success: true,
      data: newLeave,
      attendance: attendance,
      message: 'Leave application submitted and recorded in MongoDB!'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PUT /api/attendance - Update overall attendance or subjects
router.put('/', async (req, res) => {
  try {
    const updated = await Attendance.findOneAndUpdate({}, req.body, { new: true });
    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
