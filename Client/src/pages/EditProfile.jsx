import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";
import { toast } from "react-toastify";

function EditProfile() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [role, setRole] = useState("");

    useEffect(() => {

        fetchProfile();

    }, []);

    const fetchProfile = async () => {

        try {

           

            const response = await api.get(

                "/users/profile"

            );

            const user = response.data.data;

            setName(user.name);
            setEmail(user.email);
            setPhone(user.phone || "");
            setRole(user.role);

        }

        catch (error) {

            console.error(error);

            toast.error("Unable to load profile");

        }

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            

            await api.put(

                "/users/profile",

                {

                    name,

                    phone

                },

            

            );



            const storedUser = JSON.parse(localStorage.getItem("user"));

            if (storedUser) {

                storedUser.name = name;
                storedUser.phone = phone;

                localStorage.setItem(

                    "user",

                    JSON.stringify(storedUser)

                );

            }

            toast.success("Profile updated successfully");

            navigate("/profile");

        }

        catch (error) {

            console.error(error);

            toast.error(

                error.response?.data?.message ||

                "Unable to update profile"

            );

        }

    };

    return (

        <MainLayout>

            <div className="row justify-content-center">

                <div className="col-lg-7">

                    <div className="card shadow border-0">

                        <div className="card-body p-4">

                            <h3 className="mb-4">

                                Edit Profile

                            </h3>

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label className="form-label">

                                        Name <span className="text-danger">*</span>

                                    </label>

                                    <input

                                        type="text"

                                        className="form-control"

                                        value={name}

                                        onChange={(e) => setName(e.target.value)}

                                        required

                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">

                                        Email

                                    </label>

                                    <input

                                        type="email"

                                        className="form-control"

                                        value={email}

                                        disabled

                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">

                                        Phone

                                    </label>

                                    <input

                                        type="text"

                                        className="form-control"

                                        value={phone}

                                        onChange={(e) => setPhone(e.target.value)}

                                    />

                                </div>

                                <div className="mb-4">

                                    <label className="form-label">

                                        Role

                                    </label>

                                    <input

                                        type="text"

                                        className="form-control"

                                        value={role}

                                        disabled

                                    />

                                </div>

                                <div className="d-flex gap-2">

                                    <button

                                        className="btn btn-primary"

                                        type="submit"

                                    >

                                        Save Changes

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

export default EditProfile;