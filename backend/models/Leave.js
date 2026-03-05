const mongoose = require('mongoose');

const leaveSchema = new mongoose.Schema({
  employeeId: { type: String, required: true },
  employeeName: String,
  address: String,
  destination: String,
  fieldHeadId: String,
  fieldHeadName: String,
  subject: String,
  fromDate: Date,
  toDate: Date,
  status: { type: String, enum: ['pending','approved','rejected'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Leave', leaveSchema);
