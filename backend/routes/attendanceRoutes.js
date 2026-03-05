const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');

router.post('/check-in', async (req, res) => {
  const { employeeId, fingerprint } = req.body;
  const emp = await Employee.findOne({ employeeId });
  if (!emp) return res.status(404).json({ message: 'Employee not found' });
  if (emp.fingerprint && fingerprint !== emp.fingerprint) return res.status(400).json({ message: 'Fingerprint mismatch' });
  const today = new Date(); today.setHours(0,0,0,0);
  let record = emp.attendance.find(a => { const d = new Date(a.date); d.setHours(0,0,0,0); return d.getTime() === today.getTime(); });
  if (!record) {
    emp.attendance.push({ date: new Date(), checkIn: new Date() });
  } else {
    record.checkIn = new Date();
  }
  await emp.save();
  res.json({ message: 'Check-in recorded', at: new Date() });
});

router.post('/check-out', async (req, res) => {
  const { employeeId, fingerprint } = req.body;
  const emp = await Employee.findOne({ employeeId });
  if (!emp) return res.status(404).json({ message: 'Employee not found' });
  if (emp.fingerprint && fingerprint !== emp.fingerprint) return res.status(400).json({ message: 'Fingerprint mismatch' });
  const today = new Date(); today.setHours(0,0,0,0);
  let record = emp.attendance.find(a => { const d = new Date(a.date); d.setHours(0,0,0,0); return d.getTime() === today.getTime(); });
  if (!record) {
    record = { date: new Date(), checkIn: new Date(), checkOut: new Date() };
    emp.attendance.push(record);
  } else {
    record.checkOut = new Date();
  }
  await emp.save();
  res.json({ message: 'Check-out recorded', at: new Date() });
});

router.get('/my/:employeeId', async (req, res) => {
  const emp = await Employee.findOne({ employeeId: req.params.employeeId });
  if (!emp) return res.status(404).json({ message: 'Employee not found' });
  res.json(emp.attendance || []);
});

router.get('/all', async (req, res) => {
  const list = await Employee.find().select('employeeId name attendance');
  res.json(list);
});

module.exports = router;
