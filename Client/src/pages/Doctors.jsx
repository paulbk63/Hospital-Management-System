import { useEffect, useState } from "react";
import api from "../services/api";
import MainLayout from "../layouts/MainLayout";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import LoadingSpinner from "../components/LoadingSpinner";
import Pagination from "../components/Pagination";

function Doctors() {
    const [doctors, setDoctors] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const navigate = useNavigate();

    useEffect(() => {
        fetchDoctors();
    }, [currentPage, search]);

    const fetchDoctors = async () => {
        try {
            
            const response = await api.get(
                `/doctors/gety?page=${currentPage}&limit=10&search=${encodeURIComponent(search.trim())}`
            );
            setDoctors(response.data.data);
            setTotalPages(

                response.data.pagination.totalPages

            );
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const deleteDoctor = async (id) => {
        if (!window.confirm("Delete this doctor?")) return;

        try {
            
            await api.delete(
                `/doctors/${id}`
            );
            toast.success("Doctor deleted successfully");
            fetchDoctors();
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Delete Failed"
            );
        }
    };

    const filteredDoctors = doctors;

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
                    <i className="bi bi-heart-pulse fs-3 me-2 text-primary"></i>
                    <h2 className="mb-0">Doctors</h2>
                </div>
                <button
                    className="btn hms-btn-primary"
                    onClick={() => navigate("/doctors/add")}
                >
                    Add Doctor
                </button>
            </div>

            <div className="row mb-4">
                <div className="col-md-5">
                    <div className="hms-search-wrapper">
                        <i className="bi bi-search hms-search-icon"></i>
                        <input
                            className="hms-search-input form-control"
                            aria-label="Search doctors"
                            placeholder="Search Doctor..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setCurrentPage(1);
                            }}
                        />
                    </div>
                </div>
            </div>

            {filteredDoctors.length === 0 ? (
                <div className="hms-empty-state">
                    <i className="bi bi-inbox text-muted fs-1 mb-3"></i>
                    <p>No Doctors Found</p>
                </div>
            ) : (
                <div className="hms-table-container">
                    <table className="hms-table table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Department</th>
                                <th>Specialization</th>
                                <th>Phone</th>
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
                                            className="hms-action-btn edit me-2"
                                            type="button"
                                            aria-label={`Edit ${doctor.name}`}
                                            title="Edit doctor"
                                            onClick={() => navigate(`/doctors/edit/${doctor._id}`)}
                                        >
                                            <i className="bi bi-pencil-square"></i>
                                        </button>
                                        <button
                                            className="hms-action-btn delete"
                                            type="button"
                                            aria-label={`Delete ${doctor.name}`}
                                            title="Delete doctor"
                                            onClick={() => deleteDoctor(doctor._id)}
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

export default Doctors;
