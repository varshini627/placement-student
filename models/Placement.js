const mongoose = require("mongoose");

const placementSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student"
  },
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Company"
  },
  role: String,
  status: String,
  placementDate: Date
});

module.exports = mongoose.model("Placement", placementSchema);