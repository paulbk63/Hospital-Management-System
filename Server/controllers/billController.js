const Bill = require("../models/Bill");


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

        const bills = await Bill.find()

            .populate("patient")

            .sort({ createdAt: -1 });

        res.status(200).json({

            success: true,

            count: bills.length,

            data: bills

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