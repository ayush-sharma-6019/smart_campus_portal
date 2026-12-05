const express = require('express');
const router = express.Router();
const Notification = require('../models/Notification');

// GET /api/notifications - List all notifications
router.get('/', async (req, res) => {
  try {
    const list = await Notification.find().sort({ createdAt: -1 });
    const formatted = list.map(n => ({
      ...n.toObject(),
      id: n.customId || n._id.toString()
    }));
    res.json({ success: true, data: formatted });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PATCH /api/notifications/:id/read - Mark a notification as read
router.patch('/:id/read', async (req, res) => {
  try {
    const id = req.params.id;
    const notif = await Notification.findOne({
      $or: [{ customId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }]
    });

    if (!notif) {
      return res.status(404).json({ success: false, message: 'Notification not found' });
    }

    notif.read = true;
    await notif.save();

    res.json({
      success: true,
      data: { ...notif.toObject(), id: notif.customId || notif._id.toString() }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/notifications/mark-all-read - Mark all notifications as read
router.post('/mark-all-read', async (req, res) => {
  try {
    await Notification.updateMany({}, { $set: { read: true } });
    res.json({ success: true, message: 'All notifications marked as read' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE /api/notifications/:id - Delete a notification
router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await Notification.findOneAndDelete({
      $or: [{ customId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }]
    });
    res.json({ success: true, message: 'Notification deleted from MongoDB' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
