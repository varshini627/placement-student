const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const Student = require("./models/Student");
const Company = require("./models/Company");
const Placement = require("./models/Placement");

const app = express();
app.use(bodyParser.json());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/studentPlacementDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ➕ Add Student
app.post("/addStudent", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.send(student);
});

// 📋 Get Students
app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.send(students);
});

// ➕ Add Company
app.post("/addCompany", async (req, res) => {
  const company = new Company(req.body);
  await company.save();
  res.send(company);
});

// 📋 Get Companies
app.get("/companies", async (req, res) => {
  const companies = await Company.find();
  res.send(companies);
});

// 🎯 Add Placement
app.post("/addPlacement", async (req, res) => {
  const placement = new Placement(req.body);
  await placement.save();
  res.send(placement);
});

// 🔗 Get Placements with Details
app.get("/placements", async (req, res) => {
  const data = await Placement.find()
    .populate("studentId")
    .populate("companyId");
  res.send(data);
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});