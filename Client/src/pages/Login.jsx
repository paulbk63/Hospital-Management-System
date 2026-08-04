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

            const response = await api.post(

                "/users/login",

                {

                    email,

                    password

                }

            );

            localStorage.setItem(

                "token",

                response.data.token

            );

            toast.success("Login Successful");

            navigate("/dashboard");

        }

        catch (error) {

            console.error(error);

            toast.error(

                error.response?.data?.message ||

                "Login Failed"

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div
            className="container-fluid"
            style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg,#0d6efd,#6f42c1)"
            }
            } >

            <div className="row justify-content-center align-items-center"
                style={{ minHeight: "100vh" }}>

                <div className="col-lg-4 col-md-6">

                    <div className="card shadow-lg border-0"
                        style={{
                            borderRadius: "20px"
                        }}>

                        <div className="card-body p-5">




                            <div className="text-center mb-4">

                                <div className="mb-3" style={{ fontSize: "70px" }}>
                                    🏥
                                </div>

                                <h2 className="fw-bold">

                                    Hospital Management System

                                </h2>

                                <p className="text-muted">

                                    Secure Staff Login

                                </p>

                            </div>



                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label>Email</label>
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

                                    <label>Password</label>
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
                                    className="btn btn-primary btn-lg w-100"
                                    disabled={loading}
                                >

                                    {loading ? (

                                        <>
                                            <span
                                                className="spinner-border spinner-border-sm me-2"
                                            ></span>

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

                            <hr />

                            <p className="text-center text-muted mb-0">

                                © 2026 Hospital Management System

                            </p>


                        </div>

                    </div>

                </div>

            </div >
        </div>

    );

}

export default Login;