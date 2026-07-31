const express = require ("express")

const router = express.Router ();

const {createPatient } = require ("../controllers/patientController")

router.post("/register", createPatient)

module.exports = router;
