const express = require('express');
const router = express.Router();
const Mark = require('../models/Mark');

// GET /api/marks - Get student marks & SGPA
router.get('/', async (req, res) => {
  try {
    const markData = await Mark.findOne();
    if (!markData) {
      return res.status(404).json({ success: false, message: 'Marks records not found' });
    }
    res.json({ success: true, data: markData });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
