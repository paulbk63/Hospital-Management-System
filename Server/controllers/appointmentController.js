const Appointment = require("../models/Appointment");

const createAppointment = async (req,res) => {
    try {
        const appointment = new Appointment(req.body);

        const savedAppointment = await appointment.save();

        res.status(201).json ({
            success: true,
            message: "Appointment registered sucessfully",
            data: savedAppointment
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


const getAllAppointments = async (req,res) => {

    try {
        const appointments = await Appointment.find()

            .populate("patient")

            .populate("doctor");

        res.status(200).json ({
            success: true,
            count: appointments.length,
            data: appointments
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

const getAppointmentById = async (req, res) => {
    try {

        const appointment = await Appointment.findById(req.params.id)

            .populate("patient")

            .populate("doctor");

            if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
             }

        res.status(200).json({
            success: true,
            data: appointment
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const updateAppointment = async (req, res) => {

    try {

        const updatedAppointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedAppointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Appointment updated successfully",
            data: updatedAppointment
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const deleteAppointment = async (req, res) => {
    try {

        const appointment = await Appointment.findByIdAndDelete(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Appointment deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


module.exports = {createAppointment, getAllAppointments, getAppointmentById, updateAppointment, deleteAppointment};