require("dotenv").config();

const dns = require ("dns")

dns.setServers(["8.8.8.8","1.1.1.1"])



const express = require("express");
const homeRoutes = require("./routes/homeRoutes")
const connectDB = require("./config/db");
const cors = require("cors");





const patientRoutes = require ("./routes/patientRoutes")
const userRoutes = require("./routes/userRoutes")
const dashboardRoutes = require("./routes/dashboardRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const billRoutes = require("./routes/billRoutes");
const medicineRoutes = require("./routes/medicineRoutes");



const app = express();

// Middleware
app.use(express.json());

app.use(cors());
app.use ("/", homeRoutes)
app.use ("/api/patients",patientRoutes);
app.use("/api/users", userRoutes);
app.use( "/api/dashboard",dashboardRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/bills", billRoutes);
app.use("/api/medicines", medicineRoutes);
// Test Route
// app.get("/", (req, res) => {
//     res.send("Hospital Management System API is running...");
// });


//connectDB();

// Start Server only after MongoDB connects
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
};

startServer();