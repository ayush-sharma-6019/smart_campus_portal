const express = require('express');
const router = express.Router();
const Fee = require('../models/Fee');

// GET /api/fees - Get fee dashboard & payment history
router.get('/', async (req, res) => {
  try {
    const feeData = await Fee.findOne();
    if (!feeData) {
      return res.status(404).json({ success: false, message: 'Fee records not found' });
    }
    res.json({ success: true, data: feeData });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/fees/pay - Record simulated fee payment transaction in MongoDB
router.post('/pay', async (req, res) => {
  try {
    const { amount, paymentMode } = req.body;
    const payAmount = Number(amount);

    if (!payAmount || payAmount <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid payment amount' });
    }

    const feeData = await Fee.findOne();
    if (!feeData) {
      return res.status(404).json({ success: false, message: 'Fee record not found' });
    }

    const receiptId = 'REC-2026-S6-' + Math.floor(1000 + Math.random() * 9000);
    const txnRef = 'TXN_' + Math.random().toString(36).substring(2, 13).toUpperCase();
    const todayStr = new Date().toISOString().split('T')[0];

    const newReceipt = {
      id: receiptId,
      date: todayStr,
      semester: 'Semester 6 Dues Clearance',
      amount: payAmount,
      paymentMode: paymentMode || 'UPI (Google Pay)',
      transactionRef: txnRef,
      status: 'Success',
      receiptUrl: '#receipt-new'
    };

    feeData.paidAmount += payAmount;
    feeData.pendingAmount = Math.max(0, feeData.pendingAmount - payAmount);
    feeData.paymentHistory.unshift(newReceipt);

    await feeData.save();

    res.status(201).json({
      success: true,
      data: feeData,
      receipt: newReceipt,
      message: `Payment of ₹${payAmount.toLocaleString()} recorded successfully in MongoDB!`
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
