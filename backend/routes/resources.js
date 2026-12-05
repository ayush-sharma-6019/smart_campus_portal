const express = require('express');
const router = express.Router();
const Resource = require('../models/Resource');

// GET /api/resources - List all resources
router.get('/', async (req, res) => {
  try {
    const resources = await Resource.find().sort({ uploadDate: -1 });
    const formatted = resources.map(r => ({
      ...r.toObject(),
      id: r.customId || r._id.toString()
    }));
    res.json({ success: true, data: formatted });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PATCH /api/resources/:id/bookmark - Toggle bookmark
router.patch('/:id/bookmark', async (req, res) => {
  try {
    const id = req.params.id;
    const resource = await Resource.findOne({ $or: [{ customId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }] });

    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found' });
    }

    resource.bookmarked = !resource.bookmarked;
    await resource.save();

    res.json({
      success: true,
      data: { ...resource.toObject(), id: resource.customId || resource._id.toString() },
      message: resource.bookmarked ? 'Bookmarked' : 'Bookmark removed'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/resources/:id/download - Increment download count
router.post('/:id/download', async (req, res) => {
  try {
    const id = req.params.id;
    const resource = await Resource.findOne({ $or: [{ customId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }] });

    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found' });
    }

    resource.downloadsCount += 1;
    await resource.save();

    res.json({
      success: true,
      downloadsCount: resource.downloadsCount,
      message: `Downloaded ${resource.title}`
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
