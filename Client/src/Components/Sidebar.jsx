import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/");

    };

    return (

        <div
            className="bg-dark text-white p-3"
            style={{

                width: "260px",

                minHeight: "100vh",

                position: "sticky",

                top: 0

            }}
        >

            <div className="text-center mb-4">

                <h2 className="fw-bold text-info">

                    🏥 HealthPlus

                </h2>

                <small className="text-light">

                    Hospital Management System

                </small>

                <hr className="border-light" />

            </div>

            <ul className="nav flex-column">

                <li className="nav-item">
                    <NavLink

                        to="/dashboard"

                        className={({ isActive }) =>

                            `nav-link rounded mb-2 px-3 py-2 ${isActive
                                ? "bg-primary text-white"
                                : "text-light"
                            }`

                        }

                    >

                        <i className="bi bi-speedometer2 me-2"></i>

                        Dashboard

                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink

                        to="/patients"

                        className={({ isActive }) =>

                            `nav-link rounded mb-2 px-3 py-2 ${isActive
                                ? "bg-primary text-white"
                                : "text-light"
                            }`

                        }

                    >

                        <i className="bi bi-people-fill me-2"></i>

                        Patients

                    </NavLink>
                </li>

                <li className="nav-item">

                    <NavLink

                        to="/doctors"

                        className={({ isActive }) =>

                            `nav-link rounded mb-2 px-3 py-2 ${isActive
                                ? "bg-primary text-white"
                                : "text-light"
                            }`

                        }

                    >

                        <i className="bi bi-heart-pulse-fill me-2"></i>

                        Doctors

                    </NavLink>
                </li>

                <li className="nav-item">


                    <NavLink

                        to="/appointments"

                        className={({ isActive }) =>

                            `nav-link rounded mb-2 px-3 py-2 ${isActive
                                ? "bg-primary text-white"
                                : "text-light"
                            }`

                        }

                    >

                        <i className="bi bi-calendar-check-fill me-2"></i>

                        Appointments

                    </NavLink>

                </li>


                <li className="nav-item">

                    <NavLink

                        to="/bills"

                        className={({ isActive }) =>

                            `nav-link rounded mb-2 px-3 py-2 ${isActive
                                ? "bg-primary text-white"
                                : "text-light"
                            }`

                        }

                    >

                        <i className="bi bi-receipt me-2"></i>

                        Billing

                    </NavLink>

                </li>

                <li className="nav-item">
                    <NavLink
                        to="/medicines"
                        className="nav-link"
                    >
                        <i className="bi bi-capsule me-2"></i>
                        Medicines
                    </NavLink>
                </li>

                <div className="mt-5 text-center">

                    <hr className="border-secondary" />

                    <i
                        className="bi bi-person-circle"
                        style={{ fontSize: "45px" }}
                    ></i>

                    <h6 className="mt-2">

                        Administrator

                    </h6>

                    <small className="text-secondary">

                        Hospital Staff

                    </small>

                </div>

                <li className="nav-item mt-5">

                    <button

                        className="btn btn-outline-danger w-100"

                        onClick={logout}

                    >

                        <i className="bi bi-box-arrow-right me-2"></i>

                        Logout

                    </button>

                </li>

            </ul>

        </div>

    );

}

export default Sidebar;