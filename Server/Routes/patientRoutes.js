const express = require ("express")

const router = express.Router ();

const {createPatient, getAllPatients, getPatientById , updatePatient, deletePatient} = require ("../controllers/patientController")

router.post("/register", createPatient)
router.get("/gety", getAllPatients)
router.get("/gety/:id", getPatientById);
router.put("/gety/:id", updatePatient);
router.delete("/:id", deletePatient);

module.exports = router;
