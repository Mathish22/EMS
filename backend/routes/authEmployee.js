const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Employee = require('../models/Employee');
const router = express.Router();

router.post('/login', async (req, res) => {
  try {
    const { employeeId, password } = req.body;
    const emp = await Employee.findOne({ employeeId });
    if (!emp) return res.status(400).json({ message: 'Employee not found' });
    const ok = await bcrypt.compare(password || '', emp.password || '');
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ employeeId: emp.employeeId, role: 'employee' }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, employeeId: emp.employeeId, name: emp.name });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
