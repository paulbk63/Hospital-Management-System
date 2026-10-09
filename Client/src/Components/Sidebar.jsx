import { NavLink } from "react-router-dom";

function Sidebar({ isOpen = false, onClose = () => {} }) {

    return (

        <aside className={`hms-sidebar ${isOpen ? "is-open" : ""}`} aria-label="Primary navigation">

            {/* Brand */}
            <div className="hms-sidebar-brand">
                <div className="d-flex align-items-center">
                    <div className="hms-sidebar-brand-icon">
                        <i className="bi bi-heart-pulse-fill"></i>
                    </div>
                    <div>
                        <h5>LifeinX Care</h5>
                        <small>Hospital Management</small>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="hms-sidebar-nav" aria-label="Hospital management">

                <div className="hms-sidebar-label">Main Menu</div>

                <NavLink
                    to="/dashboard"
                    onClick={onClose}
                    className={({ isActive }) =>
                        `hms-nav-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-speedometer2" aria-hidden="true"></i>
                    Dashboard
                </NavLink>

                <NavLink
                    to="/patients"
                    onClick={onClose}
                    className={({ isActive }) =>
                        `hms-nav-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-people-fill" aria-hidden="true"></i>
                    Patients
                </NavLink>

                <NavLink
                    to="/doctors"
                    onClick={onClose}
                    className={({ isActive }) =>
                        `hms-nav-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-heart-pulse-fill" aria-hidden="true"></i>
                    Doctors
                </NavLink>

                <NavLink
                    to="/appointments"
                    onClick={onClose}
                    className={({ isActive }) =>
                        `hms-nav-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-calendar-check-fill" aria-hidden="true"></i>
                    Appointments
                </NavLink>

                <div className="hms-sidebar-label">Finance & Inventory</div>

                <NavLink
                    to="/bills"
                    onClick={onClose}
                    className={({ isActive }) =>
                        `hms-nav-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-receipt" aria-hidden="true"></i>
                    Billing
                </NavLink>

                <NavLink
                    to="/medicines"
                    onClick={onClose}
                    className={({ isActive }) =>
                        `hms-nav-link ${isActive ? "active" : ""}`
                    }
                >
                    <i className="bi bi-capsule" aria-hidden="true"></i>
                    Medicines
                </NavLink>

            </nav>

        </aside>

    );

}

export default Sidebar;
