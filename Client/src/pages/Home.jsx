import { Link } from "react-router-dom";

function Home() {

    return (

        <div className="container">

            <div
                className="row justify-content-center align-items-center"
                style={{ minHeight: "100vh" }}
            >

                <div className="col-md-8">

                    <div className="card shadow-lg">

                        <div className="card-body text-center p-5">

                            <h1 className="display-4 mb-3">
                                🏥 Hospital Management System
                            </h1>

                            <p className="lead text-muted">

                                A modern Hospital Management System built using
                                the MERN Stack for managing Patients,
                                Doctors, Appointments and Users.

                            </p>

                            <hr />

                            <div className="row mt-4">

                                <div className="col-md-4">

                                    <div className="card border-primary">

                                        <div className="card-body">

                                            <h5>👨‍⚕️ Doctors</h5>

                                            <p>
                                                Manage hospital doctors efficiently.
                                            </p>

                                        </div>

                                    </div>

                                </div>

                                <div className="col-md-4">

                                    <div className="card border-success">

                                        <div className="card-body">

                                            <h5>🧑‍🤝‍🧑 Patients</h5>

                                            <p>
                                                Register and manage patient records.
                                            </p>

                                        </div>

                                    </div>

                                </div>

                                <div className="col-md-4">

                                    <div className="card border-warning">

                                        <div className="card-body">

                                            <h5>📅 Appointments</h5>

                                            <p>
                                                Schedule and monitor appointments.
                                            </p>

                                        </div>

                                    </div>

                                </div>

                            </div>

                            <div className="mt-4">

                                <Link
                                    to="/login"
                                    className="btn btn-primary btn-lg"
                                >
                                    Login
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Home;