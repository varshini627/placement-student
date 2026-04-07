const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  department: String,
  cgpa: Number,
  skills: [String],
  year: Number
});

module.exports = mongoose.model("Student", studentSchema);