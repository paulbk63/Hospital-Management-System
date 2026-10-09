const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema(

    {

        name: {

            type: String,

            required: true,

            trim: true

        },

        category: {

            type: String,

            required: true

        },

        manufacturer: {

            type: String,

            required: true

        },

        price: {

            type: Number,

            required: true,

            min: 0

        },

        stock: {

            type: Number,

            required: true,

            min: 0

        },

        expiryDate: {

            type: Date,

            required: true

        }

    },

    {

        timestamps: true

    }

);

module.exports = mongoose.model(
    "Medicine",
    medicineSchema
);