const mongoose = require("mongoose");

const AuditSchema = new mongoose.Schema({
  actor: String,
  action: String,
  resourceType: String,
  resourceId: String,
  metadata: Object,
  timestamp: { type: Date, default: Date.now },
  chainTx: Object
});

module.exports = mongoose.model("Audit", AuditSchema);
