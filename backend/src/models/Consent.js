const mongoose = require("mongoose");

const ConsentSchema = new mongoose.Schema({
  patientEth: String,
  granteeEth: String,
  permissionsCID: String,
  validFrom: Date,
  validTo: Date,
  revoked: { type: Boolean, default: false },
  chainTx: Object,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Consent", ConsentSchema);
