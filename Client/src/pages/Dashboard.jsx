import MainLayout from "../layouts/MainLayout";
import { useState, useEffect } from "react";
import api from "../services/api";
import BarChart from "../components/charts/BarChart";
import PieChart from "../components/charts/PieChart";


function Dashboard() {

    const [stats, setStats] = useState({

        patients: 0,

        doctors: 0,

        appointments: 0,

        users: 0,

        medicines: 0,

        lowStockMedicines: 0,

        paidBills: 0,

        pendingBills: 0

    });

    const [recentPatients, setRecentPatients] = useState([]);

    const [recentAppointments, setRecentAppointments] = useState([]);

    useEffect(() => {

        const fetchStats = async () => {

            try {

                const token = localStorage.getItem("token");

                const response = await api.get(
                    "/dashboard/stats",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setStats(response.data);

                setRecentPatients(response.data.recentPatients);

                setRecentAppointments(response.data.recentAppointments);

            } catch (error) {

                console.error(error);

            }

        };

        fetchStats();

    }, []);

    return (

        <MainLayout>
            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold">

                        Hospital Dashboard

                    </h2>

                    <p className="text-muted">

                        Welcome to the Hospital Management System

                    </p>

                </div>

            </div>

            <div className="row">

                <div className="col-lg-3 col-md-6 mb-4">

                    <div className="card text-white bg-primary shadow">

                        <div className="card-body">

                            <h5>
                                <i className="bi bi-people-fill me-2"></i>
                                Total Patients
                            </h5>

                            <h1>{stats.patients}</h1>
                        </div>

                    </div>

                </div>

                <div className="col-lg-3 col-md-6 mb-4">

                    <div className="card text-white bg-success shadow">

                        <div className="card-body">

                            <h5>
                                <i className="bi bi-heart-pulse-fill me-2"></i>
                                Total Doctors
                            </h5>

                            <h1>{stats.doctors}</h1>
                        </div>

                    </div>

                </div>

                <div className="col-lg-3 col-md-6 mb-4">

                    <div className="card text-white bg-warning shadow">

                        <div className="card-body">

                            <h5>
                                <i className="bi bi-calendar-check-fill me-2"></i>
                                Appointments
                            </h5>

                            <h1>{stats.appointments}</h1>
                        </div>

                    </div>

                </div>

                <div className="col-lg-3 col-md-6 mb-4">

                    <div className="card text-white bg-dark shadow">

                        <div className="card-body">

                            <h5>
                                <i className="bi bi-person-badge-fill me-2"></i>
                                Total Users
                            </h5>

                            <h1>{stats.users}</h1>

                        </div>

                    </div>

                </div>

            </div>

            <div className="row">

                <div className="col-lg-3 col-md-6 mb-4">

                    <div className="card text-white bg-info shadow">

                        <div className="card-body">

                            <h5>

                                <i className="bi bi-capsule-pill me-2"></i>

                                Medicines

                            </h5>

                            <h1>{stats.medicines}</h1>

                        </div>

                    </div>

                </div>

                <div className="col-lg-3 col-md-6 mb-4">

                    <div className="card text-white bg-danger shadow">

                        <div className="card-body">

                            <h5>

                                <i className="bi bi-exclamation-triangle-fill me-2"></i>

                                Low Stock

                            </h5>

                            <h1>{stats.lowStockMedicines}</h1>

                        </div>

                    </div>

                </div>

                <div className="col-lg-3 col-md-6 mb-4">

                    <div className="card text-white bg-success shadow">

                        <div className="card-body">

                            <h5>

                                <i className="bi bi-cash-coin me-2"></i>

                                Paid Bills

                            </h5>

                            <h1>{stats.paidBills}</h1>

                        </div>

                    </div>

                </div>

                <div className="col-lg-3 col-md-6 mb-4">

                    <div className="card text-white bg-secondary shadow">

                        <div className="card-body">

                            <h5>

                                <i className="bi bi-hourglass-split me-2"></i>

                                Pending Bills

                            </h5>

                            <h1>{stats.pendingBills}</h1>

                        </div>

                    </div>

                </div>

            </div>


            <hr className="my-5" />

            <div className="row">

                <div className="col-md-6 mb-4">

                    <div className="card shadow">

                        <div className="card-body">

                            <h5 className="mb-3">

                                Appointment Analytics

                            </h5>

                            <BarChart
                                appointments={stats.appointments}
                            />

                        </div>

                    </div>

                </div>

                <div className="col-md-6 mb-4">

                    <div className="card shadow">

                        <div className="card-body">

                            <h5 className="mb-3">

                                Bill Payment Status

                            </h5>

                            <PieChart

                                paid={stats.paidBills}

                                pending={stats.pendingBills}

                            />

                        </div>

                    </div>

                </div>

            </div>

            <div className="card mt-4 shadow">

                <div className="card-body">

                    <h4>Recent Patients</h4>

                    <table className="table table-hover table-striped">

                        <thead>

                            <tr>

                                <th>Name</th>

                                <th>Phone</th>

                                <th>Blood Group</th>

                            </tr>

                        </thead>

                        <tbody>

                            {recentPatients.map((patient) => (

                                <tr key={patient._id}>

                                    <td>{patient.name}</td>

                                    <td>{patient.phone}</td>

                                    <td>{patient.bloodGroup}</td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>


            <div className="card mt-4 shadow">

                <div className="card-body">

                    <h4>Recent Appointments</h4>

                    <table className="table table-hover table-striped">

                        <thead>

                            <tr>

                                <th>Patient</th>

                                <th>Doctor</th>

                                <th>Date</th>

                                <th>Status</th>

                            </tr>

                        </thead>

                        <tbody>

                            {recentAppointments.map((appointment) => (

                                <tr key={appointment._id}>

                                    <td>{appointment.patient?.name}</td>

                                    <td>{appointment.doctor?.name}</td>

                                    <td>

                                        {appointment.appointmentDate?.substring(0, 10)}

                                    </td>

                                    <td>

                                        <span
                                            className={`badge ${appointment.status === "Completed"
                                                ? "bg-success"
                                                : appointment.status === "Scheduled"
                                                    ? "bg-warning text-dark"
                                                    : "bg-danger"
                                                }`}
                                        >

                                            {appointment.status}

                                        </span>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>



        </MainLayout>

    );

}

export default Dashboard;