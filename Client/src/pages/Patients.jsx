import { useEffect, useState } from "react";
import api from "../services/api";
import MainLayout from "../layouts/MainLayout";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import LoadingSpinner from "../components/LoadingSpinner";
import Pagination from "../components/Pagination";


function Patients() {
    const [patients, setPatients] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => { fetchPatients(); }, [currentPage, search]);

    const fetchPatients = async () => {
        setLoading(true);
        try {
            const response = await api.get(

                `/patients/gety?page=${currentPage}&limit=10&search=${encodeURIComponent(search.trim())}`

            );
            setPatients(response.data.data);
            setTotalPages(response.data.pagination.totalPages);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const deletePatient = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this patient?"
        );
        if (!confirmDelete) return;

        try {
           
            await api.delete(
                `/patients/${id}`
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

    const filteredPatients = patients;

    const navigate = useNavigate();

    if (loading) {
        return (
            <MainLayout>
                <LoadingSpinner />
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className="hms-page-header">
                <div className="d-flex align-items-center">
                    <i className="bi bi-people fs-3 me-2 text-primary"></i>
                    <h2 className="mb-0">Patients</h2>
                </div>
                <button
                    className="btn hms-btn-primary"
                    onClick={() => navigate("/patients/add")}
                >
                    Add Patient
                </button>
            </div>

            <div className="row mb-4">
                <div className="col-md-5">
                    <div className="hms-search-wrapper">
                        <i className="bi bi-search hms-search-icon"></i>
                        <input
                            type="text"
                            className="hms-search-input form-control"
                            aria-label="Search patients"
                            placeholder="Search patient..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setCurrentPage(1);
                            }}
                        />
                    </div>
                </div>
            </div>

            {filteredPatients.length === 0 ? (
                <div className="hms-empty-state">
                    <i className="bi bi-inbox text-muted fs-1 mb-3"></i>
                    <p>No Patients Found</p>
                </div>
            ) : (
                <div className="hms-table-container">
                    <table className="hms-table table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Phone</th>
                                <th>Blood Group</th>
                                <th>Gender</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredPatients.map((patient) => (
                                <tr key={patient._id}>
                                    <td>{patient.name}</td>
                                    <td>{patient.phone}</td>
                                    <td>{patient.bloodGroup}</td>
                                    <td>{patient.gender}</td>
                                    <td>
                                        <button
                                            className="hms-action-btn edit me-2"
                                            type="button"
                                            aria-label={`Edit ${patient.name}`}
                                            title="Edit patient"
                                            onClick={() => navigate(`/patients/edit/${patient._id}`)}
                                        >
                                            <i className="bi bi-pencil-square"></i>
                                        </button>
                                        <button
                                            className="hms-action-btn delete"
                                            type="button"
                                            aria-label={`Delete ${patient.name}`}
                                            title="Delete patient"
                                            onClick={() => deletePatient(patient._id)}
                                        >
                                            <i className="bi bi-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>


                    <Pagination

                        currentPage={currentPage}

                        totalPages={totalPages}

                        onPageChange={setCurrentPage}

                    />
                </div>







            )}
        </MainLayout>
    );
}

export default Patients;
