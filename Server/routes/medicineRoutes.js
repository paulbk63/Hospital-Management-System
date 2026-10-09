const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const roleMiddleware = require("../middleware/roleMiddleware");



const { createMedicine, getAllMedicines, getMedicineById, updateMedicine, deleteMedicine} = require("../controllers/medicineController");

const router = express.Router();



// Create Medicine
router.post(
    "/",
    authMiddleware,
    roleMiddleware("Admin"),
    createMedicine
);

// Get All Medicines
router.get(
    "/",
    authMiddleware,
    getAllMedicines
);

// Get Medicine By ID
router.get(
    "/:id",
    authMiddleware,
    getMedicineById
);

// Update Medicine
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    updateMedicine
);

// Delete Medicine
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    deleteMedicine
);

module.exports = router;