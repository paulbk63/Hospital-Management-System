import { Link } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";

function Home() {
    return (
        <div className="hms-home-hero">
            <ThemeToggle floating />
            <div className="hms-home-content row justify-content-center align-items-center">
                <div className="col-md-8">
                    <div className="hms-home-card shadow-lg border-0">
                        <div className="card-body text-center p-5">
                            <h1 className="display-4 mb-3">🏥</h1>
                            <h1 className="display-4 fw-bold">LifeinX Care</h1>
                            <p className="lead text-muted">Modern Healthcare Management System</p>
                            <p className="lead text-muted">
                                Manage Patients, Doctors, Appointments,
                                Billing and Hospital Operations through a
                                secure MERN Stack application.
                            </p>
                            <hr />

                            <div className="row mt-4">
                                <div className="col-md-4 mb-3">
                                    <div className="hms-feature-card h-100 shadow-sm">
                                        <div className="card-body">
                                            <div className="hms-feature-icon primary mb-3">
                                                <i className="bi bi-heart-pulse-fill text-primary" style={{ fontSize: "40px" }}></i>
                                            </div>
                                            <h5>Doctors</h5>
                                            <p>Manage hospital doctors efficiently.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4 mb-3">
                                    <div className="hms-feature-card h-100 shadow-sm">
                                        <div className="card-body">
                                            <div className="hms-feature-icon success mb-3">
                                                <i className="bi bi-people-fill text-success" style={{ fontSize: "40px" }}></i>
                                            </div>
                                            <h5>Patients</h5>
                                            <p>Register and manage patient records.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4 mb-3">
                                    <div className="hms-feature-card h-100 shadow-sm">
                                        <div className="card-body">
                                            <div className="hms-feature-icon warning mb-3">
                                                <i className="bi bi-calendar-check-fill text-warning" style={{ fontSize: "40px" }}></i>
                                            </div>
                                            <h5>Appointments</h5>
                                            <p>Schedule and monitor appointments.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-4">
                                <Link to="/login" className="hms-btn-primary btn-lg px-5">
                                    <i className="bi bi-box-arrow-in-right me-2"></i>
                                    Login
                                </Link>
                            </div>

                            <hr className="my-5" />

                            <h3 className="mb-4">Why Choose LifeinX Care?</h3>
                            <div className="row">
                                <div className="col-md-6">
                                    <ul className="list-group list-group-flush">
                                        <li className="list-group-item">🔐 Secure JWT Authentication</li>
                                        <li className="list-group-item">👥 Patient Management</li>
                                        <li className="list-group-item">🩺 Doctor Management</li>
                                    </ul>
                                </div>
                                <div className="col-md-6">
                                    <ul className="list-group list-group-flush">
                                        <li className="list-group-item">📅 Appointment Scheduling</li>
                                        <li className="list-group-item">💳 Billing Module</li>
                                        <li className="list-group-item">📄 PDF Report Generation</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <hr className="m-0" />
            <div className="py-3 bg-light">
                <p className="text-center text-muted mb-0">
                    © 2026 LifeinX Care
                </p>
            </div>
        </div>
    );
}

export default Home;
