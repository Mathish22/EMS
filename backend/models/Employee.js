const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const attendanceSchema = new mongoose.Schema({
  date: { type: Date, default: Date.now },
  checkIn: { type: Date },
  checkOut: { type: Date },
});

const employeeSchema = new mongoose.Schema({
  employeeId: { type: String, unique: true, index: true },
  name: { type: String, required: true },
  age: Number,
  bloodGroup: String,
  contactNumber: String,
  address: String,
  photo: String,
  password: String,
  fingerprint: String,
  position: String
}, { timestamps: true });

employeeSchema.add({ attendance: [attendanceSchema] });

employeeSchema.pre('save', async function(next) {
  if (!this.employeeId) {
    let unique = false;
    while (!unique) {
      const id = 'E' + Math.floor(1000 + Math.random() * 9000);
      const exists = await mongoose.models.Employee.findOne({ employeeId: id });
      if (!exists) {
        this.employeeId = id;
        unique = true;
      }
    }
  }
  if (this.isModified('password') && this.password) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});

module.exports = mongoose.model('Employee', employeeSchema);
