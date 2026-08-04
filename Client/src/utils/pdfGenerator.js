import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const generateInvoice = (bill) => {

    const doc = new jsPDF();

    doc.setFontSize(20);

    doc.text("MediPulse HMS", 70, 20);

    doc.setFontSize(14);

    doc.text("Hospital Invoice", 75, 30);

    doc.setFontSize(11);

    doc.text(`Bill Number : ${bill.billNumber}`, 14, 45);

    doc.text(
        `Date : ${new Date(bill.createdAt).toLocaleDateString("en-IN")}`,
        14,
        52
    );

    doc.text(`Patient : ${bill.patient.name}`, 14, 59);

    autoTable(doc, {

        startY: 70,

        head: [["Description", "Amount"]],

        body: [

            ["Consultation Fee", `₹ ${bill.consultationFee}`],

            ["Medicine Fee", `₹ ${bill.medicineFee}`],

            ["Lab Fee", `₹ ${bill.labFee}`],

            ["Other Charges", `₹ ${bill.otherCharges}`],

            ["Total Amount", `₹ ${bill.totalAmount}`]

        ]

    });

    const finalY = doc.lastAutoTable.finalY + 15;

    doc.text(

        `Payment Status : ${bill.paymentStatus}`,

        14,

        finalY

    );

    doc.text(

        "Thank you for choosing MediPulse HMS",

        14,

        finalY + 12

    );

    doc.save(`${bill.billNumber}.pdf`);

};