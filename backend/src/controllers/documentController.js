// backend/src/controllers/documentController.js
const ipfsService = require("../services/ipfsService");

async function uploadDocument(req, res) {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ error: "No file uploaded" });

    // Upload buffer to IPFS
    const cid = await ipfsService.uploadBuffer(file.buffer);

    res.status(200).json({ success: true, cid });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function verifyDocument(req, res) {
  try {
    const id = req.params.id;
    // implement your verification logic here
    res.status(200).json({ verified: true, id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { uploadDocument, verifyDocument };
