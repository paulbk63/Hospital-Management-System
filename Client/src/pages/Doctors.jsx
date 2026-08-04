import { useEffect, useState } from "react";
import api from "../services/api";
import MainLayout from "../layouts/MainLayout";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


function Doctors() {

    const [doctors, setDoctors] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {

        fetchDoctors();

    }, []);

    const fetchDoctors = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get(
                "/doctors/gety",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setDoctors(response.data.data);

        }

        catch (error) {

            console.error(error);

        }

        finally {

            setLoading(false);

        }

    };

    const deleteDoctor = async (id) => {

        if (!window.confirm("Delete this doctor?")) return;

        try {

            const token = localStorage.getItem("token");

            await api.delete(

                `/doctors/${id}`,

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            toast.success("Doctor deleted successfully");

            fetchDoctors();

        }

        catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Delete Failed"
            );

        }

    };

    const filteredDoctors = doctors.filter((doctor) =>
        doctor.name.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) {

        return (

            <MainLayout>

                <h3>Loading Doctors...</h3>

            </MainLayout>

        );

    }

    return (

        <MainLayout>

            <div className="d-flex justify-content-between mb-3">

                <h2>Doctors</h2>

                <button
                    className="btn btn-success"
                    onClick={() => navigate("/doctors/add")}
                >
                    Add Doctor
                </button>

            </div>

            <div className="row mb-3">

                <div className="col-md-5">

                    <input
                        className="form-control"
                        placeholder="Search Doctor..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

            </div>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>Name <span className="text-danger ms-1">*</span> </th> 

                        <th>Department <span className="text-danger ms-1">*</span> </th>

                        <th>Specialization <span className="text-danger ms-1">*</span> </th>

                        <th>Phone <span className="text-danger ms-1">*</span> </th>

                        <th>Fee</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {filteredDoctors.map((doctor) => (

                        <tr key={doctor._id}>

                            <td>{doctor.name}</td>

                            <td>{doctor.department}</td>

                            <td>{doctor.specialization}</td>

                            <td>{doctor.phone}</td>

                            <td>₹ {doctor.consultationFee}</td>

                            <td>

                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() =>
                                        navigate(`/doctors/edit/${doctor._id}`)
                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() =>
                                        deleteDoctor(doctor._id)
                                    }
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </MainLayout>

    );

}

export default Doctors;