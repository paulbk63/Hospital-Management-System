const express = require ("express")
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");



const router = express.Router ();

const {createPatient, getAllPatients, getPatientById , updatePatient, deletePatient} = require ("../controllers/patientController")

router.post("/register", authMiddleware, createPatient)
router.get("/gety",authMiddleware, getAllPatients)
router.get("/gety/:id", authMiddleware, getPatientById);
router.put("/gety/:id", authMiddleware ,updatePatient);
router.delete("/:id", authMiddleware, authorizeRoles("Admin"), deletePatient);

module.exports = router;
