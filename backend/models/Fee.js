const mongoose = require('mongoose');

const FeeHeadSchema = new mongoose.Schema({
  head: { type: String, required: true },
  amount: { type: Number, required: true }
});

const PaymentRecordSchema = new mongoose.Schema({
  id: { type: String, required: true },
  date: { type: String, required: true },
  semester: { type: String, required: true },
  amount: { type: Number, required: true },
  paymentMode: { type: String, required: true },
  transactionRef: { type: String, required: true },
  status: { type: String, default: 'Success' },
  receiptUrl: { type: String, default: '#' }
});

const PaymentPlanSchema = new mongoose.Schema({
  id: { type: String, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  semestersCovered: { type: Number, default: 1 },
  totalNominalFee: { type: Number, required: true },
  discountPercentage: { type: Number, default: 0 },
  discountSavings: { type: Number, default: 0 },
  finalPayable: { type: Number, required: true },
  perks: [{ type: String }],
  badge: { type: String, default: 'Standard' }
});

const FeeSchema = new mongoose.Schema({
  studentRollNumber: { type: String, required: true, unique: true, index: true },
  totalSemesterFee: { type: Number, default: 75000 },
  paidAmount: { type: Number, default: 60000 },
  pendingAmount: { type: Number, default: 15000 },
  paymentDeadline: { type: String, default: '2026-12-15' },
  feeBreakup: [FeeHeadSchema],
  paymentHistory: [PaymentRecordSchema],
  paymentPlans: [PaymentPlanSchema]
}, {
  timestamps: true
});

module.exports = mongoose.model('Fee', FeeSchema);
