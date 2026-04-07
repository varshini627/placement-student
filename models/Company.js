const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
  companyName: String,
  location: String,
  package: Number
});

module.exports = mongoose.model("Company", companySchema);