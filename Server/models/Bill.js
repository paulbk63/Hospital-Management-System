const mongoose = require("mongoose");

const billSchema = new mongoose.Schema(

    {
        billNumber: {

            type: String,

            unique: true,

            required: true
        },

        patient: {

            type: mongoose.Schema.Types.ObjectId,

            ref: "Patient",

            required: true

        },

        consultationFee: {

            type: Number,

            default: 0

        },

        medicineFee: {

            type: Number,

            default: 0

        },

        labFee: {

            type: Number,

            default: 0

        },

        otherCharges: {

            type: Number,

            default: 0

        },

        totalAmount: {

            type: Number,

            required: true

        },

        paymentStatus: {

            type: String,

            enum: ["Paid", "Pending"],

            default: "Pending"

        },

        remarks: {

            type: String

        }

    },

    {

        timestamps: true

    }

);

module.exports = mongoose.model("Bill", billSchema);