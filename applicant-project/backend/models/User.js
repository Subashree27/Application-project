const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  phone: String,
  aadhaar: String,
  firstName: String,
  lastName: String,
  fatherName: String,
  gender: String,
  dob: String,
  maritalStatus: String,
  community: String,
  caste: String,
  education: String,
  permanentAddress: String,
  currentAddress: String,
  district: String,
  pincode: String
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
