import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";
import { toast } from "react-toastify";

function ChangePassword() {

    const navigate = useNavigate();

    const [currentPassword, setCurrentPassword] = useState("");

    const [newPassword, setNewPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (newPassword !== confirmPassword) {

            toast.error("Passwords do not match");

            return;

        }

        try {

            await api.put(

                "/users/change-password",

                {

                    currentPassword,

                    newPassword

                }

            );

            toast.success("Password changed successfully");

            navigate("/profile");

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Unable to change password"

            );

        }

    };

    return (

        <MainLayout>

            <div className="row justify-content-center">

                <div className="col-lg-6">

                    <div className="card shadow border-0">

                        <div className="card-body p-4">

                            <h3 className="mb-4">

                                Change Password

                            </h3>

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label className="form-label">

                                        Current Password <span className="text-danger">*</span>

                                    </label>

                                    <input

                                        type="password"

                                        className="form-control"

                                        value={currentPassword}

                                        onChange={(e) => setCurrentPassword(e.target.value)}

                                        required

                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">

                                        New Password <span className="text-danger">*</span>

                                    </label>

                                    <input

                                        type="password"

                                        className="form-control"

                                        value={newPassword}

                                        onChange={(e) => setNewPassword(e.target.value)}

                                        required

                                        minLength={6}

                                    />

                                </div>

                                <div className="mb-4">

                                    <label className="form-label">

                                        Confirm Password <span className="text-danger">*</span>

                                    </label>

                                    <input

                                        type="password"

                                        className="form-control"

                                        value={confirmPassword}

                                        onChange={(e) => setConfirmPassword(e.target.value)}

                                        required

                                    />

                                </div>

                                <div className="d-flex gap-2">

                                    <button

                                        className="btn btn-primary"

                                        type="submit"

                                    >

                                        Change Password

                                    </button>

                                    <button

                                        type="button"

                                        className="btn btn-secondary"

                                        onClick={() => navigate("/profile")}

                                    >

                                        Cancel

                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </MainLayout>

    );

}

export default ChangePassword;