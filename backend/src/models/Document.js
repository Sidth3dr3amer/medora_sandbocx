const mongoose = require("mongoose");

const DocumentSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient" },
  title: String,
  mimeType: String,
  ipfsHash: String,
  recordHash: String,   // 0x...
  uploadedAt: { type: Date, default: Date.now },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  chainTx: Object
});

module.exports = mongoose.model("Document", DocumentSchema);
