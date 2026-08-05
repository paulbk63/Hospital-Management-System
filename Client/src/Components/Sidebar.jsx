import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/");

    };

    return (

        <div className="hms-sidebar">

            {/* Brand */}
            <div className="hms-sidebar-brand">
                <div className="d-flex align-items-center">
                    <div className="hms-sidebar-brand-icon">
                        <i className="bi bi-heart-pulse-fill"></i>
                    </div>
                    <div>
                        <h5>HealthPlus</h5>
                        <small>Hospital Management</small>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div className="hms-sidebar-nav">

                <div className="hms-sidebar-label">Main Menu</div>

                <NavLink
                    to="/dashboard"
                    className={({ isActive }) =>
                        `hms-nav-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-speedometer2"></i>
                    Dashboard
                </NavLink>

                <NavLink
                    to="/patients"
                    className={({ isActive }) =>
                        `hms-nav-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-people-fill"></i>
                    Patients
                </NavLink>

                <NavLink
                    to="/doctors"
                    className={({ isActive }) =>
                        `hms-nav-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-heart-pulse-fill"></i>
                    Doctors
                </NavLink>

                <NavLink
                    to="/appointments"
                    className={({ isActive }) =>
                        `hms-nav-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-calendar-check-fill"></i>
                    Appointments
                </NavLink>

                <div className="hms-sidebar-label">Finance & Inventory</div>

                <NavLink
                    to="/bills"
                    className={({ isActive }) =>
                        `hms-nav-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-receipt"></i>
                    Billing
                </NavLink>

                <NavLink
                    to="/medicines"
                    className={({ isActive }) =>
                        `hms-nav-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-capsule"></i>
                    Medicines
                </NavLink>

            </div>

            {/* Footer — User & Logout */}
            <div className="hms-sidebar-footer">

                <div className="hms-sidebar-user">
                    <div className="hms-sidebar-avatar">
                        <i className="bi bi-person-fill"></i>
                    </div>
                    <div className="hms-sidebar-user-info">
                        <h6>Administrator</h6>
                        <small>Hospital Staff</small>
                    </div>
                </div>

                <button
                    className="hms-btn-outline w-100"
                    onClick={logout}
                    style={{ justifyContent: "center" }}
                >
                    <i className="bi bi-box-arrow-right"></i>
                    Logout
                </button>

            </div>

        </div>

    );

}

export default Sidebar;