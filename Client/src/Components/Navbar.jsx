import { Link, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

function Navbar({ onMenuToggle = () => { } }) {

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

    const initials = (user.name || "User")
        .split(" ")
        .map(word => word[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();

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

                <div className="dropdown">

                <button

                    className="hms-account-toggle btn dropdown-toggle d-flex align-items-center border-0 bg-transparent"

                    data-bs-toggle="dropdown"

                    aria-expanded="false"

                    aria-haspopup="menu"

                    aria-label="Open account menu"

                >

                    <div

                        className="rounded-circle bg-primary text-white d-flex justify-content-center align-items-center me-2"

                        style={{

                            width: "42px",

                            height: "42px",

                            fontWeight: "bold"

                        }}

                    >

                        {initials}

                    </div>

                    <div className="text-start">

                        <strong>{welcomeName}</strong>

                        <br />

                        <small>{roleLabel}</small>

                    </div>

                </button>

                <ul className="hms-account-menu dropdown-menu dropdown-menu-end shadow">

                    <li>

                        <Link

                            className="dropdown-item"

                            to="/profile"

                        >

                            <i className="bi bi-person-circle me-2"></i>

                            My Profile

                        </Link>

                    </li>

                    <li>

                        <Link

                            className="dropdown-item"

                            to="/profile/change-password"

                        >

                            <i className="bi bi-key me-2"></i>

                            Change Password

                        </Link>

                    </li>

                    <li>

                        <hr className="dropdown-divider" />

                    </li>

                    <li>

                        <button

                            className="dropdown-item text-danger"

                            onClick={logout}

                        >

                            <i className="bi bi-box-arrow-right me-2"></i>

                            Logout

                        </button>

                    </li>

                </ul>

                </div>

            </div>

        </header>

    );

}

export default Navbar;
