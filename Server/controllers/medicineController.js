const Medicine = require("../models/Medicine");
const createMedicine = async (req, res) => {

    try {

        const medicine = new Medicine(req.body);

        const savedMedicine = await medicine.save();

        res.status(201).json({

            success: true,

            message: "Medicine added successfully",

            data: savedMedicine

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

const getAllMedicines = async (req, res) => {

    try {

        const medicines = await Medicine.find()

            .sort({ createdAt: -1 });

        res.status(200).json({

            success: true,

            count: medicines.length,

            data: medicines

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

const getMedicineById = async (req, res) => {

    try {

        const medicine = await Medicine.findById(req.params.id);

        if (!medicine) {

            return res.status(404).json({

                success: false,

                message: "Medicine not found"

            });

        }

        res.status(200).json({

            success: true,

            data: medicine

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

const updateMedicine = async (req, res) => {

    try {

        const updatedMedicine = await Medicine.findByIdAndUpdate(

            req.params.id,

            req.body,

            {

                new: true,

                runValidators: true

            }

        );

        if (!updatedMedicine) {

            return res.status(404).json({

                success: false,

                message: "Medicine not found"

            });

        }

        res.status(200).json({

            success: true,

            message: "Medicine updated successfully",

            data: updatedMedicine

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
const deleteMedicine = async (req, res) => {

    try {

        const deletedMedicine = await Medicine.findByIdAndDelete(

            req.params.id

        );

        if (!deletedMedicine) {

            return res.status(404).json({

                success: false,

                message: "Medicine not found"

            });

        }

        res.status(200).json({

            success: true,

            message: "Medicine deleted successfully"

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

    createMedicine,

    getAllMedicines,

    getMedicineById,

    updateMedicine,

    deleteMedicine

};