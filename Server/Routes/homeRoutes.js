

const express = require("express");

const router = express.Router();

router.get("/", (req,res) => {
    res.send("welcome to hospital management api")
});

module.exports = router;