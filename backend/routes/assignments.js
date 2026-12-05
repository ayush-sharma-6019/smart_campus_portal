const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');

// GET /api/assignments - List all assignments
router.get('/', async (req, res) => {
  try {
    const list = await Assignment.find().sort({ deadline: 1 });
    const formatted = list.map(a => ({
      ...a.toObject(),
      id: a.customId || a._id.toString()
    }));
    res.json({ success: true, data: formatted });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/assignments/:id/submit - Submit assignment coursework
router.post('/:id/submit', async (req, res) => {
  try {
    const id = req.params.id;
    const { fileName, fileSize, notes } = req.body;

    const assignment = await Assignment.findOne({ $or: [{ customId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }] });

    if (!assignment) {
      return res.status(404).json({ success: false, message: 'Assignment not found' });
    }

    assignment.status = 'Submitted';
    assignment.submission = {
      fileName: fileName || `${assignment.subjectCode}_Assignment_Solution.zip`,
      fileSize: fileSize || '1.8 MB',
      submittedAt: new Date().toISOString(),
      notes: notes || 'Submitted on time via Student Portal'
    };

    await assignment.save();

    res.json({
      success: true,
      data: { ...assignment.toObject(), id: assignment.customId || assignment._id.toString() },
      message: `Assignment "${assignment.title}" submitted and stored in MongoDB!`
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
