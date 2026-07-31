require("dotenv").config();

const dns = require ("dns")

dns.setServers(["8.8.8.8","1.1.1.1"])



const express = require("express");
const homeRoutes = require("./routes/homeRoutes")
const connectDB = require("./config/db");




const patientRoutes = require ("./routes/patientRoutes")


const app = express();

// Middleware
app.use(express.json());


app.use ("/", homeRoutes)
app.use ("/api/patients",patientRoutes);



// Test Route
// app.get("/", (req, res) => {
//     res.send("Hospital Management System API is running...");
// });


connectDB();

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});