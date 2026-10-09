import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

function Profile() {

    const [user, setUser] = useState(null);

    useEffect(() => {

        fetchProfile();

    }, []);

    const fetchProfile = async () => {

        try {

            

            const response = await api.get(

                "/users/profile",

            );

            setUser(response.data.data);

        }

        catch (error) {

            console.error(error);

            toast.error("Unable to fetch profile");

        }

    };

    if (!user) {

        return (

            <MainLayout>

                <h4>Loading Profile...</h4>

            </MainLayout>

        );

    }

    return (

        <MainLayout>

            <div className="row justify-content-center">

                <div className="col-md-8">

                    <div className="card shadow">

                        <div className="card-body">

                            <div className="text-center mb-4">

                                <div style={{ fontSize: "70px" }}>

                                    👤

                                </div>

                                <h3 className="fw-bold">

                                    {user.name}

                                </h3>

                                <p className="text-muted">

                                    {user.email}

                                </p>

                            </div>

                            <table className="table">

                                <tbody>

                                    <tr>

                                        <th>Role</th>

                                        <td>{user.role}</td>

                                    </tr>

                                    <tr>

                                        <th>Phone</th>

                                        <td>{user.phone || "Not Available"}</td>

                                    </tr>

                                    <tr>

                                        <th>Status</th>

                                        <td>

                                            {

                                                user.isActive ?

                                                    <span className="badge bg-success">

                                                        Active

                                                    </span>

                                                    :

                                                    <span className="badge bg-danger">

                                                        Inactive

                                                    </span>

                                            }

                                        </td>

                                    </tr>

                                    <tr>

                                        <th>Joined</th>

                                        <td>

                                            {

                                                new Date(

                                                    user.createdAt

                                                ).toLocaleDateString()

                                            }

                                        </td>

                                    </tr>

                                </tbody>

                            </table>

                            <div className="d-flex gap-2">

                                <Link

                                    to="/profile/edit"

                                    className="btn btn-primary"

                                >

                                    Edit Profile

                                </Link>

                                <Link

                                    to="/profile/change-password"

                                    className="btn btn-warning"

                                >

                                    Change Password

                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </MainLayout>

    );

}

export default Profile;