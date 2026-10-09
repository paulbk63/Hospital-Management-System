const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const authorizeRoles = require("../middleware/roleMiddleware");

const {

    createBill,

    getAllBills,

    getBillById,

    updateBill,

    deleteBill

} = require("../controllers/billController");

router.post(
    "/",
    authMiddleware,
    createBill
);

router.get(
    "/",
    authMiddleware,
    getAllBills
);

router.get(
    "/:id",
    authMiddleware,
    getBillById
);


router.put(

    "/:id",

    authMiddleware,

    updateBill

);

router.delete(

    "/:id",

    authMiddleware,

    authorizeRoles("Admin"),

    deleteBill

);
module.exports = router;