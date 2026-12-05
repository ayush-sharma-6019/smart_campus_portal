const express = require('express');
const router = express.Router();
const Club = require('../models/Club');

// GET /api/clubs - List all clubs
router.get('/', async (req, res) => {
  try {
    const clubs = await Club.find().sort({ membersCount: -1 });
    const formatted = clubs.map(c => ({
      ...c.toObject(),
      id: c.customId || c._id.toString()
    }));
    res.json({ success: true, data: formatted });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PATCH /api/clubs/:id/membership - Toggle club membership
router.patch('/:id/membership', async (req, res) => {
  try {
    const id = req.params.id;
    const club = await Club.findOne({ $or: [{ customId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }] });

    if (!club) {
      return res.status(404).json({ success: false, message: 'Club not found' });
    }

    club.isMember = !club.isMember;
    club.membersCount = club.isMember ? club.membersCount + 1 : Math.max(0, club.membersCount - 1);

    await club.save();
    res.json({
      success: true,
      data: { ...club.toObject(), id: club.customId || club._id.toString() },
      message: club.isMember ? `Joined ${club.name}` : `Left ${club.name}`
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
