const express = require('express');
const router = express.Router();
const LostFound = require('../models/LostFound');

// GET /api/lostfound - List all items
router.get('/', async (req, res) => {
  try {
    const items = await LostFound.find().sort({ createdAt: -1 });
    const formatted = items.map(i => ({
      ...i.toObject(),
      id: i.customId || i._id.toString()
    }));
    res.json({ success: true, data: formatted });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/lostfound - Report new lost or found item
router.post('/', async (req, res) => {
  try {
    const { title, type, category, location, date, time, description, contactName, contactInfo, image } = req.body;
    if (!title || !location) {
      return res.status(400).json({ success: false, message: 'Title and location are required' });
    }

    const customId = 'lf-' + Date.now();
    const newItem = await LostFound.create({
      customId,
      title: title.trim(),
      type: type || 'Lost',
      category: category || 'Electronics',
      location: location.trim(),
      date: date || new Date().toISOString().split('T')[0],
      time: time || '12:00 PM',
      status: 'Open',
      description: description || 'Reported via Student Portal',
      contactName: contactName || 'Student',
      contactInfo: contactInfo || '',
      image: image || 'https://images.unsplash.com/photo-1585336261026-7f415dcba957?auto=format&fit=crop&q=80&w=400'
    });

    res.status(201).json({
      success: true,
      data: { ...newItem.toObject(), id: customId },
      message: `${newItem.type} item reported and saved in MongoDB!`
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PATCH /api/lostfound/:id/claim - Mark item as Claimed
router.patch('/:id/claim', async (req, res) => {
  try {
    const id = req.params.id;
    const item = await LostFound.findOne({ $or: [{ customId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }] });

    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }

    item.status = 'Claimed';
    await item.save();

    res.json({
      success: true,
      data: { ...item.toObject(), id: item.customId || item._id.toString() },
      message: 'Item marked as Claimed / Recovered in MongoDB'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE /api/lostfound/:id - Delete item
router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await LostFound.findOneAndDelete({ $or: [{ customId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }] });
    res.json({ success: true, message: 'Item deleted from MongoDB' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
