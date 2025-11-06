const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");
const auth = require("../middlewares/auth");
const { uploadDocument, verifyDocument } = require("../controllers/documentController");

router.post("/upload", auth, upload.single("file"), uploadDocument);
router.get("/:id/verify", auth, verifyDocument);

router.post("/test-ipfs", async (req, res) => {
  try {
    const ipfsService = require("../services/ipfsService");
    const result = await ipfsService.uploadBuffer(Buffer.from("Hello Pinata!"));
    res.json({ success: true, ...result, url: `https://gateway.pinata.cloud/ipfs/${result.cid}` });
  } catch (err) {
    console.error("IPFS test failed:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});



module.exports = router;

