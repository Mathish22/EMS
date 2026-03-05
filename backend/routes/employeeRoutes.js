const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');
const bcrypt = require('bcryptjs');

router.post('/', async (req, res) => {
  try {
    const { name, age, bloodGroup, contactNumber, address, photo, password, fingerprint, position } = req.body;
    if (!name || !password) return res.status(400).json({ message: 'Name and password are required' });
    const emp = new Employee({ name, age, bloodGroup, contactNumber, address, photo, password, fingerprint, position });
    await emp.save();
    res.status(201).json({ message: 'Employee created', employeeId: emp.employeeId, id: emp._id });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.get('/', async (req, res) => {
  const list = await Employee.find().select('-password -fingerprint');
  res.json(list);
});

router.get('/me/:employeeId', async (req, res) => {
  const emp = await Employee.findOne({ employeeId: req.params.employeeId }).select('-password -fingerprint');
  if (!emp) return res.status(404).json({ message: 'Not found' });
  res.json(emp);
});

router.put('/:id', async (req, res) => {
  try {
    const updates = { ...req.body };
    if (updates.password) updates.password = await bcrypt.hash(updates.password, 10);
    const updated = await Employee.findByIdAndUpdate(req.params.id, updates, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Employee.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Employee not found' });
    res.json({ message: 'Employee deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
