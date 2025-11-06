const Patient = require("../models/Patient");
const { recordHash } = require("../services/hashService");
const blockchain = require("../services/blockchainService");

async function createPatient(req, res) {
  const { name, dob, gender, wallets, systemPatientId, contactCID } = req.body;
  if (!name) return res.status(400).json({ error: "name required" });

  const patient = await Patient.create({
    systemPatientId,
    name,
    dob: dob ? new Date(dob) : undefined,
    gender,
    wallets: wallets || [],
    contactCID
  });

  // Optionally store a lightweight proof on-chain (hash)
  try {
    const doc = {
      patientId: patient._id.toString(),
      name: patient.name,
      dob: patient.dob ? patient.dob.toISOString() : null,
      wallets: patient.wallets
    };
    const rhash = recordHash(doc);
    // if blockchain configured, store proof
    if (blockchain && blockchain.storeDocumentProof) {
      await blockchain.storeDocumentProof("patient:placeholder", rhash);
      patient.recordHash = rhash;
      await patient.save();
    }
  } catch (err) {
    console.warn("chain store skipped", err.message);
  }

  res.json(patient);
}

async function getPatient(req, res) {
  const { id } = req.params;
  const patient = await Patient.findById(id);
  if (!patient) return res.status(404).json({ error: "not found" });
  res.json(patient);
}

module.exports = { createPatient, getPatient };
