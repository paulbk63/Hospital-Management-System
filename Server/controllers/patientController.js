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
                success: false,
                message: error.message
            });
        }
    };


const getAllPatients = async (req,res) => {

    try {
        const patients = await Patient.find ();

        res.status(200).json ({
            success: true,
            count: patients.length,
            data: patients
        });
    }

    catch(error)
    {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getPatientById = async (req, res) => {
    try {

        const patient = await Patient.findById(req.params.id);

        if (!patient) {
            return res.status(404).json({
                success: false,
                message: "Patient not found"
            });
        }

        res.status(200).json({
            success: true,
            data: patient
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const updatePatient = async (req, res) => {

    try {

        const updatedPatient = await Patient.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedPatient) {
            return res.status(404).json({
                success: false,
                message: "Patient not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Patient updated successfully",
            data: updatedPatient
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const deletePatient = async (req, res) => {
    try {

        const patient = await Patient.findByIdAndDelete(req.params.id);

        if (!patient) {
            return res.status(404).json({
                success: false,
                message: "Patient not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Patient deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


module.exports = {createPatient, getAllPatients, getPatientById, updatePatient, deletePatient};