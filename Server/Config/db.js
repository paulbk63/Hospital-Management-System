const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("mongodb connected sucessfully")

    }

    catch(error){
        console.error("database connection failed ", error.message);
        process.exit(1);
    }
};

module.exports =connectDB;