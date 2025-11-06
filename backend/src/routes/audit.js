const express = require("express");
const router = express.Router();
const { getAudits } = require("../controllers/auditController");
const auth = require("../middlewares/auth");

router.get("/", auth, getAudits);

module.exports = router;
