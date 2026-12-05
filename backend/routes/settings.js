const express = require('express');
const router = express.Router();
const Setting = require('../models/Setting');

// GET /api/settings - Get settings
router.get('/', async (req, res) => {
  try {
    const settings = await Setting.findOne();
    if (!settings) {
      return res.status(404).json({ success: false, message: 'Settings not found' });
    }
    res.json({ success: true, data: settings });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PUT /api/settings - Update settings (e.g. min attendance threshold)
router.put('/', async (req, res) => {
  try {
    let settings = await Setting.findOne();
    if (!settings) {
      settings = new Setting(req.body);
    } else {
      if (req.body.minAttendancePercent !== undefined) {
        settings.minAttendancePercent = Number(req.body.minAttendancePercent);
      }
      if (req.body.earlyPaymentDiscountPercent !== undefined) {
        settings.earlyPaymentDiscountPercent = Number(req.body.earlyPaymentDiscountPercent);
      }
      if (req.body.twoSemesterDiscountPercent !== undefined) {
        settings.twoSemesterDiscountPercent = Number(req.body.twoSemesterDiscountPercent);
      }
      if (req.body.fourSemesterDiscountPercent !== undefined) {
        settings.fourSemesterDiscountPercent = Number(req.body.fourSemesterDiscountPercent);
      }
    }

    await settings.save();
    res.json({ success: true, data: settings, message: 'Settings updated in MongoDB!' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
