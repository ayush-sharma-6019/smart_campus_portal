const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

// GET /api/events - List all events
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    const formatted = events.map(e => ({
      ...e.toObject(),
      id: e.customId || e._id.toString()
    }));
    res.json({ success: true, data: formatted });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PATCH /api/events/:id/register - Toggle event registration
router.patch('/:id/register', async (req, res) => {
  try {
    const id = req.params.id;
    const event = await Event.findOne({ $or: [{ customId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }] });

    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    event.isRegistered = !event.isRegistered;
    if (event.isRegistered) {
      event.registeredCount = Math.min(event.capacity, event.registeredCount + 1);
    } else {
      event.registeredCount = Math.max(0, event.registeredCount - 1);
    }

    await event.save();
    res.json({
      success: true,
      data: { ...event.toObject(), id: event.customId || event._id.toString() },
      message: event.isRegistered ? 'Registered successfully' : 'Registration cancelled'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/events - Create new event
router.post('/', async (req, res) => {
  try {
    const { title, category, date, time, venue, organizer, capacity, description, image } = req.body;
    if (!title || !date || !venue) {
      return res.status(400).json({ success: false, message: 'Title, date, and venue are required' });
    }

    const customId = 'evt-' + Date.now();
    const newEvent = await Event.create({
      customId,
      title,
      category: category || 'Technical',
      date,
      time: time || '10:00 AM - 04:00 PM',
      venue,
      organizer: organizer || 'Campus Council',
      capacity: Number(capacity) || 100,
      registeredCount: 0,
      isRegistered: false,
      description: description || '',
      image: image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600'
    });

    res.status(201).json({ success: true, data: { ...newEvent.toObject(), id: customId } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
