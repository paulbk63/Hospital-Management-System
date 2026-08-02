const mongoose = require ("mongoose");
const patientSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: true,
        trim: true
    },
    dob: {
        type: Date,
        required: true
    },
    gender: {
        type: String,
        required: true,
        enum: ["Male", "Female", "Other"]
    },
    bloodGroup: {
        type: String,
        required: true,
        enum: ["A+","A-","B+","B-","AB+","AB-","O+","O-"]
    },
    phone: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true,
        trim: true
    },
    height: {
        type: Number,
        min: 0
    },
    weight: {
        type: Number,
        min: 0
    },
    maritalStatus: {
        type: String,
        enum: ["Single","Married","Divorced","Widowed"]
    },
    idProofType: {
        type: String,
        enum: ["Aadhaar","Passport","Driving Licence","Voter ID"],
        required: true
    },
    idProofNumber: {
    type: String
},
    allergies: {
        type: String,
        default: "None"
    }
},
{
    timestamps: true
}
);

module.exports = mongoose.model("Patient", patientSchema);