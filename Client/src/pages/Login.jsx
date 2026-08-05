import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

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
            toast.error(error.response?.data?.message || "Login Failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="hms-login-page">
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

                            <form className="hms-form" onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="hms-form-label">Email</label>
                                    <span className="text-danger ms-1">*</span>
                                    <input
                                        type="email"
                                        className="form-control form-control-lg"
                                        placeholder="Enter Email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="hms-form-label">Password</label>
                                    <span className="text-danger ms-1">*</span>
                                    <input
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
