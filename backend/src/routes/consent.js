const express = require("express");
const router = express.Router();
const { grantConsent, revokeConsent } = require("../controllers/consentController");
const auth = require("../middlewares/auth");

router.post("/grant", auth, grantConsent);
router.post("/revoke/:id", auth, revokeConsent);

module.exports = router;
