const express = require ("express")

const router = express.Router ();

const {createPatient, getAllPatients } = require ("../controllers/patientController")

router.post("/register", createPatient)
router.get("/gety", getAllPatients)

module.exports = router;
