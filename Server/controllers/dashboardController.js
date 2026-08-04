const Patient = require("../models/Patient");
const User = require("../models/User");
const Appointment = require("../models/Appointment")
const Doctor = require("../models/Doctor")
const Bill = require("../models/Bill");

const getDashboardStats = async (req, res) => {

    try {

        const totalPatients = await Patient.countDocuments();

        const totalUsers = await User.countDocuments();

        const totalAppointments = await Appointment.countDocuments();

        const totalDoctors = await Doctor.countDocuments();

        const paidBills = await Bill.countDocuments({paymentStatus: "Paid"});

        const pendingBills = await Bill.countDocuments({paymentStatus: "Pending"});


        const recentPatients = await Patient.find()

        .sort({ createdAt: -1 })

        .limit(5);



        const recentAppointments = await Appointment.find()

        .populate("patient")

        .populate("doctor")

        .sort({ createdAt: -1 })

        .limit(5);


        res.status(200).json({

            success: true,

            patients: totalPatients,

            users: totalUsers,

            doctors: totalDoctors,

            appointments: totalAppointments,

            recentPatients,

            recentAppointments,

            paidBills,

            pendingBills

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

module.exports = {
    getDashboardStats
};