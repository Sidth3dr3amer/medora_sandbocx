const Audit = require("../models/Audit");
async function getAudits(req, res) {
  const audits = await Audit.find().sort({ timestamp: -1 }).limit(200);
  res.json(audits);
}
module.exports = { getAudits };
