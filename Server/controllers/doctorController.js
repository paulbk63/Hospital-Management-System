const Doctor = require("../models/Doctor");

const createDoctor = async (req,res) => {
    try {
        const doctor = new Doctor(req.body);

        const savedDoctor = await doctor.save();

        res.status(201).json ({
            success: true,
            message: "Doctor registered sucessfully",
            data: savedDoctor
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


const getAllDoctors = async (req,res) => {

    try {
        const doctors = await Doctor.find ();

        res.status(200).json ({
            success: true,
            count: doctors.length,
            data: doctors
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

const getDoctorById = async (req, res) => {
    try {

        const doctor = await Doctor.findById(req.params.id);

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        res.status(200).json({
            success: true,
            data: doctor
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const updatedDoctor = async (req, res) => {

    try {

        const updatedPatient = await Doctor.findByIdAndUpdate(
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
                message: "Doctor not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Doctor updated successfully",
            data: updatedDoctor
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const deleteDoctor = async (req, res) => {
    try {

        const doctor = await Doctor.findByIdAndDelete(req.params.id);

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Doctor deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


module.exports = {createDoctor, getAllDoctors, getDoctorById, updatedDoctor, deleteDoctor};