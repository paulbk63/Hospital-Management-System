import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="hms-not-found d-flex flex-column justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
            <h1 className="display-1 fw-bold">404</h1>
            <h2>Page Not Found</h2>
            <p className="text-muted mb-4">The page you are looking for does not exist or has been moved.</p>
            <Link to="/dashboard" className="hms-btn-primary">
                Return to Dashboard
            </Link>
        </div>
    );
}

export default NotFound;