const Patient = require("../models/Patient");
const { createSearchRegex } = require("../utils/search");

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


const getAllPatients = async (req, res) => {

    try {

        const page = parseInt(req.query.page) || 1;

        const limit = parseInt(req.query.limit) || 10;

        const search = (req.query.search || "").trim();
        const filter = search
            ? {
                $or: [
                    { name: createSearchRegex(search) },
                    { phone: createSearchRegex(search) },
                    { bloodGroup: createSearchRegex(search) },
                    { gender: createSearchRegex(search) },
                    { address: createSearchRegex(search) },
                    { idProofNumber: createSearchRegex(search) }
                ]
            }
            : {};

        const skip = (page - 1) * limit;

        const totalPatients = await Patient.countDocuments(filter);

        const patients = await Patient.find(filter)

            .sort({ createdAt: -1 })

            .skip(skip)

            .limit(limit);

        res.status(200).json({

            success: true,

            data: patients,

            pagination: {

                currentPage: page,

                totalPages: Math.ceil(totalPatients / limit),

                totalRecords: totalPatients,

                limit

            }

        });

    }

    catch (error) {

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
