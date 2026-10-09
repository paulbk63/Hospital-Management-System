import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";
import ThemeToggle from "../components/ThemeToggle";

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [loginError, setLoginError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setLoginError("");

        try {
            const response = await api.post("/users/login", {
                email,
                password
            });

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));
            toast.success("Login Successful");
            navigate("/dashboard");
        } catch (error) {
            console.error(error);
            const message = error.response?.data?.message ||
                (error.response ? "Invalid email or password" : "Unable to connect to the server. Please try again.");
            setLoginError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="hms-login-page">
            <ThemeToggle floating />
            <div className="hms-login-content row justify-content-center align-items-center">
                <div className="col-lg-4 col-md-6">
                    <div className="hms-login-card shadow-lg border-0">
                        <div className="card-body p-5">

                            <div className="text-center mb-4">
                                <div className="hms-login-logo mb-3">
                                    <i className="bi bi-heart-pulse-fill"></i>
                                </div>
                                <h2 className="fw-bold">LifeinX Care</h2>
                                <p className="text-muted">Secure Staff Login</p>
                            </div>

                            {loginError && (
                                <div className="hms-login-alert" role="alert" aria-live="assertive">
                                    <i className="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>
                                    <span>{loginError}</span>
                                </div>
                            )}

                            <form className="hms-form" onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="hms-form-label" htmlFor="login-email">
                                        Email <span className="required" aria-hidden="true">*</span>
                                    </label>
                                    <input
                                        id="login-email"
                                        type="email"
                                        className="form-control form-control-lg"
                                        placeholder="Enter Email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="hms-form-label" htmlFor="login-password">
                                        Password <span className="required" aria-hidden="true">*</span>
                                    </label>
                                    <input
                                        id="login-password"
                                        type="password"
                                        className="form-control form-control-lg"
                                        placeholder="Enter Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="hms-btn-primary btn-lg w-100"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2"></span>
                                            Logging in...
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-box-arrow-in-right me-2"></i>
                                            Login
                                        </>
                                    )}
                                </button>
                            </form>

                            <Link
                                to="/"
                                className="hms-btn-outline hms-login-home-link"
                            >
                                <i className="bi bi-arrow-left me-2" aria-hidden="true"></i>
                                Back to Home
                            </Link>

                        </div>
                    </div>
                </div>
            </div>
            <hr />
                            <p className="text-center text-muted mb-0">
                                © 2026 LifeinX Care
                            </p>
        </div>
        
    );
}

export default Login;
