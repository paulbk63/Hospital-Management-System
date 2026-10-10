import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";
import { toast } from "react-toastify";
import LoadingSpinner from "../Components/LoadingSpinner";
import Pagination from "../Components/Pagination";

function Appointments() {
    const navigate = useNavigate();
    const [appointments, setAppointments] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        fetchAppointments();
    }, [currentPage, search]);

    const fetchAppointments = async () => {
        try {
            const response = await api.get(
                `/appointments/gety?page=${currentPage}&limit=10&search=${encodeURIComponent(search.trim())}`
            );
            setAppointments(response.data.data);
            setTotalPages(

                response.data.pagination.totalPages

            );
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const deleteAppointment = async (id) => {
        if (!window.confirm("Delete this appointment?")) return;

        try {
            
            await api.delete(
                `/appointments/${id}`
            );
            fetchAppointments();
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Delete Failed"
            );
        }
    };

    const filteredAppointments = appointments;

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
                    <i className="bi bi-calendar-check fs-3 me-2 text-primary"></i>
                    <h2 className="mb-0">Appointments</h2>
                </div>
                <button
                    className="btn hms-btn-primary"
                    onClick={() => navigate("/appointments/add")}
                >
                    Add Appointment
                </button>
            </div>

            <div className="row mb-4">
                <div className="col-md-6">
                    <div className="hms-search-wrapper">
                        <i className="bi bi-search hms-search-icon"></i>
                        <input
                            type="text"
                            className="hms-search-input form-control"
                            aria-label="Search appointments"
                            placeholder="Search by Patient, Doctor or Status..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setCurrentPage(1);
                            }}
                        />
                    </div>
                </div>
            </div>

            {filteredAppointments.length === 0 ? (
                <div className="hms-empty-state">
                    <i className="bi bi-inbox text-muted fs-1 mb-3"></i>
                    <p>No Appointments Found</p>
                </div>
            ) : (
                <div className="hms-table-container">
                    <table className="hms-table table">
                        <thead>
                            <tr>
                                <th>Patient</th>
                                <th>Doctor</th>
                                <th>Date</th>
                                <th>Time</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredAppointments.map((appointment) => (
                                <tr key={appointment._id}>
                                    <td>{appointment.patient?.name}</td>
                                    <td>{appointment.doctor?.name}</td>
                                    <td>{appointment.appointmentDate?.substring(0, 10)}</td>
                                    <td>{appointment.appointmentTime}</td>
                                    <td>
                                        <span className={`hms-badge ${appointment.status === 'Completed' ? 'hms-badge-success' :
                                                appointment.status === 'Cancelled' ? 'hms-badge-danger' :
                                                    'hms-badge-warning'
                                            }`}>
                                            {appointment.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            className="hms-action-btn edit me-2"
                                            type="button"
                                            aria-label="Edit appointment"
                                            title="Edit appointment"
                                            onClick={() => navigate(`/appointments/edit/${appointment._id}`)}
                                        >
                                            <i className="bi bi-pencil-square"></i>
                                        </button>
                                        <button
                                            className="hms-action-btn delete"
                                            type="button"
                                            aria-label="Delete appointment"
                                            title="Delete appointment"
                                            onClick={() => deleteAppointment(appointment._id)}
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

export default Appointments;
