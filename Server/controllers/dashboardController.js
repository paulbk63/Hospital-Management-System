const Patient = require("../models/Patient");
const User = require("../models/User");

const getDashboardStats = async (req, res) => {

    try {

        const totalPatients = await Patient.countDocuments();

        const totalUsers = await User.countDocuments();

        res.status(200).json({

            success: true,

            patients: totalPatients,

            users: totalUsers,

            doctors: 0,

            appointments: 0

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