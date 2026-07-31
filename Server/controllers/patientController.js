const Patient = require("../models/Patient");

const createPatient = async (req,res) => {
    try {
        const patient = new Patient(req.body);

        const savedPatient = await patient.save();

        res.status(201).json ({
            success: true,
            message: "Patient registered sucessfully",
            data: savedPatient
        });
    }

        catch(error)
        {
            res.status(500).json ({
                success: true,
                message: error.message
            });
        }
    };
module.exports = {createPatient};