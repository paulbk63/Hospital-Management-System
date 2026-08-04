import { Link, useNavigate } from "react-router-dom";

function Sidebar() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("token");

        navigate("/");

    };

    return (

        <div
            className="bg-dark text-white p-3"
            style={{
                width: "250px",
                minHeight: "100vh"
            }}
        >

            <h3 className="mb-4">
                🏥 HMS
            </h3>

            <ul className="nav flex-column">

                <li className="nav-item">
                    <Link className="nav-link text-white" to="/dashboard">
                        🏠 Dashboard
                    </Link>
                </li>

                <li className="nav-item">
                    <Link className="nav-link text-white" to="/patients">
                        👥 Patients
                    </Link>
                </li>

                <li className="nav-item">
                    <Link className="nav-link text-white" to="/doctors">
                        👨‍⚕️ Doctors
                    </Link>
                </li>

                <li className="nav-item">
                    <Link className="nav-link text-white" to="/appointments">
                        📅 Appointments
                    </Link>
                </li>


                <li className="nav-item">

                    <Link
                        className="nav-link"
                        to="/bills"
                    >

                        <i className="bi bi-receipt me-2"></i>

                        Billing

                    </Link>

                </li>

                <li className="nav-item">
                    <Link
                        to="/medicines"
                        className="nav-link"
                    >
                        <i className="bi bi-capsule me-2"></i>
                        Medicines
                    </Link>
                </li>

                <li className="nav-item mt-5">

                    <button
                        className="btn btn-danger w-100"
                        onClick={logout}
                    >
                        🚪 Logout
                    </button>

                </li>

            </ul>

        </div>

    );

}

export default Sidebar;