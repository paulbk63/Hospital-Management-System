import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";
import { toast } from "react-toastify";

function Appointments() {

    const navigate = useNavigate();

    const [appointments, setAppointments] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchAppointments();

    }, []);

    const fetchAppointments = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get(

                "/appointments/gety",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setAppointments(response.data.data);

        }

        catch (error) {

            console.error(error);

        }

        finally {

            setLoading(false);

        }

    };

    const deleteAppointment = async (id) => {

        if (!window.confirm("Delete this appointment?")) return;

        try {

            const token = localStorage.getItem("token");

            await api.delete(

                `/appointments/${id}`,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            fetchAppointments();

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Delete Failed"

            );

        }

    };


    const filteredAppointments = appointments.filter((appointment) => {

        const patientName =
            appointment.patient?.name?.toLowerCase() || "";

        const doctorName =
            appointment.doctor?.name?.toLowerCase() || "";

        const status =
            appointment.status?.toLowerCase() || "";

        const searchText = search.toLowerCase();

        return (

            patientName.includes(searchText) ||

            doctorName.includes(searchText) ||

            status.includes(searchText)

        );

    });

    if (loading) {

        return (

            <MainLayout>

                <h3>Loading...</h3>

            </MainLayout>

        );

    }

    return (

        <MainLayout>

            <div className="d-flex justify-content-between mb-3">

                <h2>Appointments</h2>

                <button

                    className="btn btn-success"

                    onClick={() => navigate("/appointments/add")}

                >

                    Add Appointment

                </button>


            </div>


            <input
                type="text"
                className="form-control mb-3"
                placeholder="Search by Patient, Doctor or Status..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <table className="table table-bordered">

                <thead className="table-dark">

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

                            <td>

                                {appointment.patient?.name}

                            </td>

                            <td>

                                {appointment.doctor?.name}

                            </td>

                            <td>

                                {appointment.appointmentDate?.substring(0, 10)}

                            </td>

                            <td>

                                {appointment.appointmentTime}

                            </td>

                            <td>

                                {appointment.status}

                            </td>

                            <td>

                                <button

                                    className="btn btn-warning btn-sm me-2"

                                    onClick={() =>

                                        navigate(`/appointments/edit/${appointment._id}`)

                                    }

                                >

                                    Edit

                                </button>

                                <button

                                    className="btn btn-danger btn-sm"

                                    onClick={() =>

                                        deleteAppointment(appointment._id)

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

export default Appointments;