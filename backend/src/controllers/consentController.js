const Consent = require("../models/Consent");
const blockchain = require("../services/blockchainService");

async function grantConsent(req, res) {
  const { patientEth, granteeEth, permissionsCID, validFrom, validTo } = req.body;
  if (!patientEth || !granteeEth || !permissionsCID) return res.status(400).json({ error: "missing" });

  let receipt = null;
  try {
    receipt = await blockchain.grantConsent(patientEth, granteeEth, permissionsCID, Math.floor(new Date(validFrom).getTime()/1000), Math.floor(new Date(validTo).getTime()/1000));
  } catch (err) {
    console.warn("chain consent failed", err.message);
  }

  const c = await Consent.create({ patientEth, granteeEth, permissionsCID, validFrom: new Date(validFrom), validTo: new Date(validTo), chainTx: receipt });
  res.json(c);
}

async function revokeConsent(req, res) {
  const { id } = req.params;
  const c = await Consent.findById(id);
  if (!c) return res.status(404).json({ error: "not found" });
  try {
    // If chain configured, we can call revoke - omitted here because contract requires id on-chain
    // We'll mark revoked locally
    c.revoked = true;
    await c.save();
    res.json(c);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { grantConsent, revokeConsent };
