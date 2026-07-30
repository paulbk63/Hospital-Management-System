const express = require("express");
const homeRoutes = require("./Routes/homeRoutes.js")

require("dotenv").config();

const app = express();

// Middleware
app.use(express.json());

app.use ("/", homeRoutes)

// Test Route
// app.get("/", (req, res) => {
//     res.send("Hospital Management System API is running...");
// });

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});