const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema({
  systemPatientId: String,
  name: { type: String, required: true },
  dob: Date,
  gender: String,
  wallets: [String],
  contactCID: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: Date,
  deletedAt: Date,
  recordHash: String // 0x...
});

module.exports = mongoose.model("Patient", PatientSchema);
