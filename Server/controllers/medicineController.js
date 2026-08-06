const Medicine = require("../models/Medicine");
const { createSearchRegex } = require("../utils/search");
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
                    { category: createSearchRegex(search) },
                    { manufacturer: createSearchRegex(search) }
                ]
            }
            : {};

        const totalMedicines = await Medicine.countDocuments(filter);

        const medicines = await Medicine.find(filter)

            .sort({ createdAt: -1 })

            .skip(skip)

            .limit(limit);

        res.status(200).json({

            success: true,

            data: medicines,

            pagination: {

                currentPage: page,

                totalPages: Math.ceil(totalMedicines / limit),

                totalRecords: totalMedicines,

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
