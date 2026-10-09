const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");


const {createAppointment, getAllAppointments, getAppointmentById, deleteAppointment, updateAppointment} = require("../controllers/appointmentController");




const router = express.Router();

router.post("/register", authMiddleware, createAppointment);

router.get("/gety", authMiddleware, getAllAppointments);

router.get("/gety/:id", authMiddleware, getAppointmentById);

router.put("/gety/:id", authMiddleware, updateAppointment);

router.delete( "/:id",authMiddleware,authorizeRoles("Admin"), deleteAppointment);

module.exports = router;