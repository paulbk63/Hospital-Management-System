const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

const {

    createDoctor,

    getAllDoctors,

    getDoctorById,

    updatedDoctor,

    deleteDoctor

} = require("../controllers/doctorController");

router.post(
    "/register",
    authMiddleware,
    createDoctor
);

router.get(
    "/gety",
    authMiddleware,
    getAllDoctors
);

router.get(
    "/gety/:id",
    authMiddleware,
    getDoctorById
);

router.put(
    "/gety/:id",
    authMiddleware,
    updatedDoctor
);

router.delete(
    "/:id",
    authMiddleware,
    authorizeRoles("Admin"),
    deleteDoctor
);

module.exports = router;