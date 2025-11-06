const express = require("express");
const router = express.Router();
const { createPatient, getPatient } = require("../controllers/patientController");
const auth = require("../middlewares/auth");

router.post("/", auth, createPatient);
router.get("/:id", auth, getPatient);

module.exports = router;
