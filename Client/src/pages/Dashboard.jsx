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
                const response = await api.get("/dashboard/stats", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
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
                <div className="hms-page-header">
                    <h2 className="fw-bold">Welcome to LifeinX Care</h2>
                    <p className="hms-page-subtitle">Hospital Dashboard · Your daily operations overview</p>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-3 col-md-6 mb-4">
                    <div className="hms-stat-card shadow">
                        <div className="hms-stat-icon primary">
                            <i className="bi bi-people-fill"></i>
                        </div>
                        <div className="hms-stat-info">
                            <p>Total Patients</p>
                            <h3>{stats.patients}</h3>
                        </div>
                    </div>
                </div>

                <div className="col-lg-3 col-md-6 mb-4">
                    <div className="hms-stat-card shadow">
                        <div className="hms-stat-icon success">
                            <i className="bi bi-heart-pulse-fill"></i>
                        </div>
                        <div className="hms-stat-info">
                            <p>Total Doctors</p>
                            <h3>{stats.doctors}</h3>
                        </div>
                    </div>
                </div>

                <div className="col-lg-3 col-md-6 mb-4">
                    <div className="hms-stat-card shadow">
                        <div className="hms-stat-icon warning">
                            <i className="bi bi-calendar-check-fill"></i>
                        </div>
                        <div className="hms-stat-info">
                            <p>Appointments</p>
                            <h3>{stats.appointments}</h3>
                        </div>
                    </div>
                </div>

                <div className="col-lg-3 col-md-6 mb-4">
                    <div className="hms-stat-card shadow">
                        <div className="hms-stat-icon info">
                            <i className="bi bi-person-badge-fill"></i>
                        </div>
                        <div className="hms-stat-info">
                            <p>Total Users</p>
                            <h3>{stats.users}</h3>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-3 col-md-6 mb-4">
                    <div className="hms-stat-card shadow">
                        <div className="hms-stat-icon info">
                            <i className="bi bi-capsule-pill"></i>
                        </div>
                        <div className="hms-stat-info">
                            <p>Medicines</p>
                            <h3>{stats.medicines}</h3>
                        </div>
                    </div>
                </div>

                <div className="col-lg-3 col-md-6 mb-4">
                    <div className="hms-stat-card shadow">
                        <div className="hms-stat-icon danger">
                            <i className="bi bi-exclamation-triangle-fill"></i>
                        </div>
                        <div className="hms-stat-info">
                            <p>Low Stock</p>
                            <h3>{stats.lowStockMedicines}</h3>
                        </div>
                    </div>
                </div>

                <div className="col-lg-3 col-md-6 mb-4">
                    <div className="hms-stat-card shadow">
                        <div className="hms-stat-icon success">
                            <i className="bi bi-cash-coin"></i>
                        </div>
                        <div className="hms-stat-info">
                            <p>Paid Bills</p>
                            <h3>{stats.paidBills}</h3>
                        </div>
                    </div>
                </div>

                <div className="col-lg-3 col-md-6 mb-4">
                    <div className="hms-stat-card shadow">
                        <div className="hms-stat-icon warning">
                            <i className="bi bi-hourglass-split"></i>
                        </div>
                        <div className="hms-stat-info">
                            <p>Pending Bills</p>
                            <h3>{stats.pendingBills}</h3>
                        </div>
                    </div>
                </div>
            </div>

            <hr className="my-5" />

            <div className="row">
                <div className="col-md-6 mb-4">
                    <div className="hms-card shadow">
                        <div className="card-body">
                            <h5 className="mb-3">Appointment Analytics</h5>
                            <BarChart appointments={stats.appointments} />
                        </div>
                    </div>
                </div>

                <div className="col-md-6 mb-4">
                    <div className="hms-card shadow">
                        <div className="card-body">
                            <h5 className="mb-3">Bill Payment Status</h5>
                            <PieChart paid={stats.paidBills} pending={stats.pendingBills} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="hms-card mt-4 shadow">
                <div className="card-body">
                    <h4>Recent Patients</h4>
                    <div className="hms-table-container">
                        <table className="hms-table table table-hover">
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
            </div>

            <div className="hms-card mt-4 shadow">
                <div className="card-body">
                    <h4>Recent Appointments</h4>
                    <div className="hms-table-container">
                        <table className="hms-table table table-hover">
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
                                        <td>{appointment.appointmentDate?.substring(0, 10)}</td>
                                        <td>
                                            <span
                                                className={`hms-badge ${
                                                    appointment.status === "Completed"
                                                        ? "hms-badge-success"
                                                        : appointment.status === "Scheduled"
                                                            ? "hms-badge-warning"
                                                            : "hms-badge-danger"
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
            </div>
        </MainLayout>
    );
}

export default Dashboard;
