require("dotenv").config();




// Fix DNS resolution issues with MongoDB Atlas
const dns = require ("dns")

dns.setServers(["8.8.8.8","1.1.1.1"])


const User = require("../models/User");
const bcrypt = require("bcrypt");

const CLEAR_EXISTING_DATA = false;

const TOTAL_PATIENTS = 10;
const TOTAL_DOCTORS = 10;
const TOTAL_APPOINTMENTS = 10;
const TOTAL_BILLS = 10;


const mongoose = require("mongoose");
const { faker } = require("@faker-js/faker");

const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");
const Bill = require("../models/Bill");


async function connectDB() {

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB Connected");

    await seedUsers();

}


async function seedUsers() {

    const password = await bcrypt.hash(
        "Password@123",
        10
    );

    const users = [

        {

            name: "System Administrator",

            email: "admin@hospital.com",

            password,

            role: "Admin"

        },

        {

            name: "Reception Desk",

            email: "reception@hospital.com",

            password,

            role: "Receptionist"

        },

        {

            name: "Demo Doctor",

            email: "doctor@hospital.com",

            password,

            role: "Doctor"

        }

    ];

    // Prevent duplicate users
    for (const user of users) {

        const exists = await User.findOne({

            email: user.email

        });

        if (!exists) {

            await User.create(user);

        }

    }

    console.log("Users seeded");

}

async function seedPatients() {

    const patients = [];

    for (let i = 0; i < TOTAL_PATIENTS; i++) {

        patients.push({

            name: faker.person.fullName(),

            dob: faker.date.birthdate({
                 min: 18,
                 max: 80,
                 mode: "age"}),

            gender: faker.helpers.arrayElement([
                "Male",
                "Female"
            ]),

            bloodGroup: faker.helpers.arrayElement([
                "A+",
                "A-",
                "B+",
                "B-",
                "AB+",
                "AB-",
                "O+",
                "O-"
            ]),

            phone: faker.string.numeric(10),

            address: faker.location.streetAddress(),

            maritalStatus: faker.helpers.arrayElement([
                "Single",
                "Married"
            ]),

            idProofType: "Aadhaar",

            idProofNumber: faker.string.numeric(12),

            height: faker.number.int({
                min: 150,
                max: 190
            }),

            weight: faker.number.int({
                min: 45,
                max: 95
            }),

            allergies: faker.helpers.arrayElement([
                "None",
                "Dust",
                "Penicillin"
            ])

        });

    }

    const savedPatients = await Patient.insertMany(patients);

    return savedPatients;

}


async function seedDoctors() {

    const departments = [

        "General Medicine",

        "Cardiology",

        "Orthopedics",

        "Neurology",

        "Dermatology",

        "Pediatrics",

        "ENT",

        "Radiology"

    ];

    const doctors = [];

    for (let i = 0; i < TOTAL_DOCTORS; i++) {

        const department = faker.helpers.arrayElement(departments);

        doctors.push({

            name: faker.person.fullName(),

            specialization: department,

            department,

            qualification: faker.helpers.arrayElement([

                "MBBS",

                "MBBS, MD",

                "MBBS, MS",

                "MBBS, DM"

            ]),

            experience: faker.number.int({

                min: 1,

                max: 25

            }),

            phone: faker.string.numeric(10),

            email: faker.internet.email().toLowerCase(),

            consultationFee: faker.number.int({

                min: 300,

                max: 1500

            }),

            availability: faker.datatype.boolean()

        });

    }

    const savedDoctors = await Doctor.insertMany(doctors);

    return savedDoctors;

}


async function seedAppointments(patients, doctors) {

    const appointments = [];

    const statuses = [

        "Scheduled",

        "Completed",

        "Cancelled"

    ];

    for (let i = 0; i < TOTAL_APPOINTMENTS; i++) {

        appointments.push({

            patient:

                faker.helpers.arrayElement(patients)._id,

            doctor:

                faker.helpers.arrayElement(doctors)._id,

            appointmentDate:

                faker.date.soon(),

            appointmentTime:

                faker.helpers.arrayElement([

                    "09:00 AM",

                    "10:30 AM",

                    "12:00 PM",

                    "02:00 PM",

                    "04:30 PM"

                ]),

            reason:

                faker.helpers.arrayElement([

                    "General Checkup",

                    "Fever",

                    "Skin Allergy",

                    "Back Pain",

                    "Blood Pressure"

                ]),

            status:

                faker.helpers.arrayElement(statuses)

        });

    }

    const savedAppointments =

        await Appointment.insertMany(appointments);

    return savedAppointments;

}

async function seedBills(patients) {

    const bills = [];

    for (let i = 0; i < TOTAL_BILLS; i++) {

        const consultationFee =
            faker.number.int({
                min: 300,
                max: 1000
            });

        const medicineFee =
            faker.number.int({
                min: 100,
                max: 800
            });

        const labFee =
            faker.number.int({
                min: 0,
                max: 500
            });

        const otherCharges =
            faker.number.int({
                min: 0,
                max: 300
            });

        const totalAmount =

            consultationFee +

            medicineFee +

            labFee +

            otherCharges;

    
            const year = new Date().getFullYear();

            const existingBills = await Bill.countDocuments();

        bills.push({

            billNumber: `BILL-${year}-${String(existingBills + i + 1).padStart(4, "0")}`,

            patient:

                faker.helpers.arrayElement(patients)._id,

            consultationFee,

            medicineFee,

            labFee,

            otherCharges,

            totalAmount,

            paymentStatus:

                faker.helpers.arrayElement([

                    "Paid",

                    "Pending"

                ]),

            remarks:

                "Seed Data"

        });

    }

    return await Bill.insertMany(bills);

}



async function seedDatabase() {

    try {

        await connectDB();



        console.log("Connected to MongoDB");


        // Optional: Clear existing demo data
       if (CLEAR_EXISTING_DATA) {

    await Patient.deleteMany({});
    await Doctor.deleteMany({});
    await Appointment.deleteMany({});
    await Bill.deleteMany({});


    console.log("Old demo data deleted");

  }

  else {

    console.log("Keeping existing data");

}


        const patients = await seedPatients();

        console.log("Patients seeded");

        const doctors = await seedDoctors();

        console.log("Doctors seeded");

        await seedAppointments(

            patients,

            doctors

        );

        console.log("Appointments seeded");

        await seedBills(patients);

        console.log("Bills seeded");

        console.log("✅ Database seeding completed successfully!");

    } catch (error) {

        console.error(error);

    } finally {

        await mongoose.connection.close();

    }

}

seedDatabase();