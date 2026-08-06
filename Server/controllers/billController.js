const Bill = require("../models/Bill");
const Patient = require("../models/Patient");
const { createSearchRegex } = require("../utils/search");


// Create Bill
const createBill = async (req, res) => {

    

    try {

        const {

            patient,

            consultationFee,

            medicineFee,

            labFee,

            otherCharges,

            paymentStatus,

            remarks

        } = req.body;

        const totalAmount =

            Number(consultationFee || 0) +

            Number(medicineFee || 0) +

            Number(labFee || 0) +

            Number(otherCharges || 0);


            // generate bill number
            const year = new Date().getFullYear();

            const billCount = await Bill.countDocuments();

        const billNumber = `BILL-${year}-${String(
    billCount + 1
).padStart(4, "0")}`;

// create bill
        const bill = new Bill({

            billNumber,

            patient,

            consultationFee,

            medicineFee,

            labFee,

            otherCharges,

            totalAmount,

            paymentStatus,

            remarks

        });

        

        const savedBill = await bill.save();

        res.status(201).json({

            success: true,

            message: "Bill created successfully",

            data: savedBill

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};



const getAllBills = async (req, res) => {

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
            const matchingPatients = await Patient.find({ name: regex }).select("_id");

            filter = {
                $or: [
                    { billNumber: regex },
                    { paymentStatus: regex },
                    { remarks: regex },
                    { patient: { $in: matchingPatients.map((patient) => patient._id) } }
                ]
            };
        }

        const totalBills = await Bill.countDocuments(filter);

        const bills = await Bill.find(filter)

            .populate("patient")

            .sort({ createdAt: -1 })

            .skip(skip)

            .limit(limit);

        res.status(200).json({

            success: true,

            data: bills,

            pagination: {

                currentPage: page,

                totalPages: Math.ceil(totalBills / limit),

                totalRecords: totalBills,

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


const getBillById = async (req, res) => {

    try {

        const bill = await Bill.findById(req.params.id)

            .populate("patient");

        if (!bill) {

            return res.status(404).json({

                success: false,

                message: "Bill not found"

            });

        }

        res.status(200).json({

            success: true,

            data: bill

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


const updateBill = async (req, res) => {

    try {

        const {

            patient,

            consultationFee,

            medicineFee,

            labFee,

            otherCharges,

            paymentStatus,

            remarks

        } = req.body;

        const totalAmount =

            Number(consultationFee || 0) +

            Number(medicineFee || 0) +

            Number(labFee || 0) +

            Number(otherCharges || 0);

        const updatedBill = await Bill.findByIdAndUpdate(

            req.params.id,

            {

                patient,

                consultationFee,

                medicineFee,

                labFee,

                otherCharges,

                totalAmount,

                paymentStatus,

                remarks

            },

            {

                new: true,

                runValidators: true

            }

        );

        if (!updatedBill) {

            return res.status(404).json({

                success: false,

                message: "Bill not found"

            });

        }

        res.status(200).json({

            success: true,

            message: "Bill updated successfully",

            data: updatedBill

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


const deleteBill = async (req, res) => {

    try {

        const bill = await Bill.findByIdAndDelete(req.params.id);

        if (!bill) {

            return res.status(404).json({

                success: false,

                message: "Bill not found"

            });

        }

        res.status(200).json({

            success: true,

            message: "Bill deleted successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};



module.exports = {createBill, getAllBills, getBillById, updateBill, deleteBill};
