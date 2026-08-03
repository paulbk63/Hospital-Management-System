import MainLayout from "../layouts/MainLayout";
import { useState, useEffect } from "react";
import api from "../services/api";


function Dashboard() {

    const [stats, setStats] = useState({
        patients: 0,
        users: 0,
        doctors: 0,
        appointments: 0
    });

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

                <div className="col-md-4">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h5>Total Patients</h5>

                            <h2>{stats.patients}</h2>
                        </div>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h5>Total Doctors</h5>

                            <h2>{stats.doctors}</h2>
                        </div>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h5>Appointments</h5>

                            <h2>{stats.appointments}</h2>
                        </div>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h5>Total Users</h5>

                            <h2>{stats.users}</h2>

                        </div>

                    </div>

                </div>

            </div>

        </MainLayout>

    );

}

export default Dashboard;