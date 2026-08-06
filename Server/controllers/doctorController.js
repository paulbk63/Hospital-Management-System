const Doctor = require("../models/Doctor");
const { createSearchRegex } = require("../utils/search");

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


const getAllDoctors = async (req, res) => {

    try {

        const page = Math.max(parseInt(req.query.page) || 1, 1);

const limit = Math.min(
    Math.max(parseInt(req.query.limit) || 10, 1),
    100
);

const skip = (page - 1) * limit;

        const search = (req.query.search || "").trim();
        const filter = search
            ? {
                $or: [
                    { name: createSearchRegex(search) },
                    { department: createSearchRegex(search) },
                    { specialization: createSearchRegex(search) },
                    { qualification: createSearchRegex(search) },
                    { phone: createSearchRegex(search) },
                    { email: createSearchRegex(search) }
                ]
            }
            : {};

        const totalDoctors = await Doctor.countDocuments(filter);

        const doctors = await Doctor.find(filter)

            .sort({ createdAt: -1 })

            .skip(skip)

            .limit(limit);

        res.status(200).json({

            success: true,

            data: doctors,

            pagination: {

                currentPage: page,

                totalPages: Math.ceil(totalDoctors / limit),

                totalRecords: totalDoctors,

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

        const updatedDoctor = await Doctor.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedDoctor) {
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
