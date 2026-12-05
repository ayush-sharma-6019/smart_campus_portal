const express = require('express');
const router = express.Router();
const Announcement = require('../models/Announcement');
const Notification = require('../models/Notification');

// GET /api/announcements - Get all announcements
router.get('/', async (req, res) => {
  try {
    const list = await Announcement.find().sort({ pinned: -1, createdAt: -1 });
    const formatted = list.map(item => ({
      ...item.toObject(),
      id: item.customId || item._id.toString()
    }));
    res.json({ success: true, data: formatted });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/announcements - Broadcast a new notice as admin
router.post('/', async (req, res) => {
  try {
    const { title, category, urgency, pinned, author, summary, content, pushNotification } = req.body;

    if (!title || !summary) {
      return res.status(400).json({ success: false, message: 'Title and summary are required' });
    }

    const customId = 'ann-' + Date.now();
    const todayStr = new Date().toISOString().split('T')[0];

    const newNotice = await Announcement.create({
      customId,
      title: title.trim(),
      category: category || 'General',
      date: todayStr,
      urgency: urgency || 'Normal',
      pinned: !!pinned,
      author: author || 'Office of the Dean',
      read: false,
      summary: summary.trim(),
      content: content ? content.trim() : summary.trim()
    });

    // Optionally push to notification bell
    if (pushNotification) {
      await Notification.create({
        customId: 'notif-' + Date.now(),
        title: `📢 ${author || 'Office of the Dean'}`,
        message: `${title}: ${summary}`,
        time: 'Just now',
        type: 'notice',
        read: false
      });
    }

    const responseItem = {
      ...newNotice.toObject(),
      id: newNotice.customId
    };

    res.status(201).json({ success: true, data: responseItem, message: 'Notice published and stored in MongoDB!' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PATCH /api/announcements/:id/read - Toggle read status
router.patch('/:id/read', async (req, res) => {
  try {
    const id = req.params.id;
    const notice = await Announcement.findOne({ $or: [{ customId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }] });
    
    if (!notice) {
      return res.status(404).json({ success: false, message: 'Notice not found' });
    }

    notice.read = !notice.read;
    await notice.save();

    res.json({ success: true, data: { ...notice.toObject(), id: notice.customId || notice._id.toString() } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE /api/announcements/:id - Delete an announcement
router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await Announcement.findOneAndDelete({ $or: [{ customId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }] });
    res.json({ success: true, message: 'Announcement deleted from MongoDB' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
