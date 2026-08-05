import { useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

function Navbar({ onMenuToggle = () => {} }) {

    const navigate = useNavigate();
    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : {};

    const roleLabels = {
        Admin: "Administrator",
        Doctor: "Doctor",
        Receptionist: "Receptionist",
        "Lab Assistant": "Lab Assistant"
    };

    const roleLabel = roleLabels[user.role] || "Hospital Staff";
    const welcomeName = user.name || roleLabel;

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    const today = new Date().toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (

        <header className="hms-topbar">

            <div className="d-flex align-items-center gap-12">
                <button
                    type="button"
                    className="hms-mobile-menu-toggle"
                    aria-label="Open navigation menu"
                    onClick={onMenuToggle}
                >
                    <i className="bi bi-list"></i>
                </button>
                <h4>
                    <i className="bi bi-building me-2" style={{ color: 'var(--hms-primary-light)' }}></i>
                    LifeinX Care
                </h4>
            </div>

            <div className="hms-topbar-right">
                <span className="hms-date-display">
                    <i className="bi bi-calendar3 me-1" aria-hidden="true"></i>
                    {today}
                </span>
                <ThemeToggle />
                <span className="hms-user-summary">
                    <span className="hms-topbar-avatar">
                        <i className="bi bi-person-fill"></i>
                    </span>
                    <span className="hms-user-copy">
                        <strong>Welcome, {welcomeName}</strong>
                        <small>{roleLabel} · Hospital Staff</small>
                    </span>
                </span>
                <button
                    type="button"
                    className="hms-btn-outline hms-topbar-logout"
                    onClick={logout}
                >
                    <i className="bi bi-box-arrow-right"></i>
                    <span>Logout</span>
                </button>
            </div>

        </header>

    );

}

export default Navbar;
