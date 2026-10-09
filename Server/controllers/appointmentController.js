const Appointment = require("../models/Appointment");
const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const { createSearchRegex } = require("../utils/search");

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


const getAllAppointments = async (req, res) => {

    try {

       const page = Math.max(parseInt(req.query.page) || 1, 1);

const limit = Math.min(
    Math.max(parseInt(req.query.limit) || 10, 1),
    100
);

       const skip = (page - 1) * limit;

        const search = (req.query.search || "").trim();
        let filter = {};

        if (search) {
            const regex = createSearchRegex(search);
            const [matchingPatients, matchingDoctors] = await Promise.all([
                Patient.find({ name: regex }).select("_id"),
                Doctor.find({ name: regex }).select("_id")
            ]);

            const searchConditions = [
                { status: regex },
                { reason: regex },
                { appointmentTime: regex },
                { patient: { $in: matchingPatients.map((patient) => patient._id) } },
                { doctor: { $in: matchingDoctors.map((doctor) => doctor._id) } }
            ];

            const parsedDate = new Date(search);
            if (!Number.isNaN(parsedDate.getTime())) {
                const nextDate = new Date(parsedDate);
                nextDate.setDate(nextDate.getDate() + 1);
                searchConditions.push({
                    appointmentDate: { $gte: parsedDate, $lt: nextDate }
                });
            }

            filter = { $or: searchConditions };
        }

        const totalAppointments = await Appointment.countDocuments(filter);

        const appointments = await Appointment.find(filter)

            .populate("patient")

            .populate("doctor")

            .sort({ createdAt: -1 })

            .skip(skip)

            .limit(limit);

        res.status(200).json({

            success: true,

            data: appointments,

            pagination: {

                currentPage: page,

                totalPages: Math.ceil(totalAppointments / limit),

                totalRecords: totalAppointments,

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
