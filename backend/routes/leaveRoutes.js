const express = require('express');
const router = express.Router();
const Leave = require('../models/Leave');
const Employee = require('../models/Employee');

router.post('/', async (req, res) => {
  try {
    const { employeeId, destination, fieldHeadId, subject, fromDate, toDate } = req.body;
    const emp = await Employee.findOne({ employeeId });
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    const doc = await Leave.create({
      employeeId,
      employeeName: emp.name,
      address: emp.address,
      destination,
      fieldHeadId,
      subject,
      fromDate,
      toDate
    });
    res.status(201).json({ message: 'Leave submitted', id: doc._id });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.get('/field-head/:fieldHeadId', async (req, res) => {
  const list = await Leave.find({ fieldHeadId: req.params.fieldHeadId }).sort({ createdAt: -1 });
  res.json(list);
});

router.post('/:id/approve', async (req, res) => {
  const doc = await Leave.findByIdAndUpdate(req.params.id, { status: 'approved' }, { new: true });
  if (!doc) return res.status(404).json({ message: 'Not found' });
  res.json(doc);
});

router.post('/:id/reject', async (req, res) => {
  const doc = await Leave.findByIdAndUpdate(req.params.id, { status: 'rejected' }, { new: true });
  if (!doc) return res.status(404).json({ message: 'Not found' });
  res.json(doc);
});

router.get('/my/:employeeId', async (req, res) => {
  const list = await Leave.find({ employeeId: req.params.employeeId }).sort({ createdAt: -1 });
  res.json(list);
});

module.exports = router;
