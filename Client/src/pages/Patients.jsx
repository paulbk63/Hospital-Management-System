import { useEffect, useState } from "react";
import api from "../services/api";
import MainLayout from "../layouts/MainLayout";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


function Patients() {

    const [patients, setPatients] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    

    useEffect(() => {

        fetchPatients();

    }, []);

    const fetchPatients = async () => {

        setLoading(true);

        try {

            const token = localStorage.getItem("token");

            const response = await api.get(
                "/patients/gety",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setPatients(response.data.data);

        }

        catch (error) {

            console.error(error);

        }

        finally {

            setLoading(false);

        }

    };


    const deletePatient = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this patient?"
        );

        if (!confirmDelete) return;

        try {

            const token = localStorage.getItem("token");

            await api.delete(
                `/patients/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            toast.success("Patient deleted successfully");

            fetchPatients();

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Delete Failed"
            );

        }

    };




    const filteredPatients = patients.filter((patient) =>
        patient.name.toLowerCase().includes(search.toLowerCase())
    );






    const navigate = useNavigate();




    if (loading) {

        return (

            <MainLayout>

                <h3>Loading patients...</h3>

            </MainLayout>

        );

    }

    return (

        <MainLayout>

            <div className="d-flex justify-content-between mb-3">

                <h2>Patients</h2>

                <button
                    className="btn btn-success"
                    onClick={() => navigate("/patients/add")}
                >
                    Add Patient
                </button>

            </div>


            <div className="row mb-3">

                <div className="col-md-5">

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search patient..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

            </div>

            <table className="table table-bordered table-hover">


                <thead className="table-dark">

                    <tr>

                        <th>Name <span className="text-danger ms-1">*</span></th>

                        <th>Phone <span className="text-danger ms-1">*</span> </th>

                        <th>Blood Group<span className="text-danger ms-1">*</span> </th>

                        <th>Gender<span className="text-danger ms-1">*</span> </th>

                        <th>Actions <span className="text-danger ms-1">*</span> </th>

                    </tr>

                </thead>

                <tbody>

                    {filteredPatients.length === 0 ? (

                        <tr>

                            <td
                                colSpan="5"
                                className="text-center text-danger"
                            >

                                No Patients Found

                            </td>

                        </tr>

                    ) : (

                        filteredPatients.map((patient) => (

                            <tr key={patient._id}>

                                <td>{patient.name}</td>

                                <td>{patient.phone}</td>

                                <td>{patient.bloodGroup}</td>

                                <td>{patient.gender}</td>

                                <td>

                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        onClick={() => navigate(`/patients/edit/${patient._id}`)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => deletePatient(patient._id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </MainLayout>

    );

}

export default Patients;