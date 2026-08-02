const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(

    {

        name: {
            type: String,
            required: true,
            trim: true
        },

        specialization: {
            type: String,
            required: true
        },

        department: {
            type: String,
            required: true
        },

        qualification: {
            type: String,
            required: true
        },

        experience: {
            type: Number,
            min: 0,
            default: 0
        },

        phone: {
            type: String,
            required: true
        },

        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
            unique: true
        },

        consultationFee: {
            type: Number,
            min: 0
        },

        availability: {
            type: Boolean,
            default: true
        }

    },

    {

        timestamps: true

    }

);

module.exports = mongoose.model("Doctor", doctorSchema);