import { useEffect, useState } from "react";
import api from "../services/api";

function AppointmentForm({
    formData,
    handleChange,
    handleSubmit,
    buttonText
}) {

    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);

    useEffect(() => {

        fetchData();

    }, []);

    const fetchData = async () => {

        try {

            const token = localStorage.getItem("token");

            const patientResponse = await api.get(
                "/patients/gety",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const doctorResponse = await api.get(
                "/doctors/gety",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setPatients(patientResponse.data.data);
            setDoctors(doctorResponse.data.data);

        }

        catch (error) {

            console.error(error);

        }

    };

    return (

        <form onSubmit={handleSubmit}>

            <select
                className="form-control mb-3"
                name="patient"
                value={formData.patient}
                onChange={handleChange}
                required
            >

                <option value="">Select Patient</option>

                {patients.map((patient) => (

                    <option
                        key={patient._id}
                        value={patient._id}
                    >

                        {patient.name}

                    </option>

                ))}

            </select>

            <select
                className="form-control mb-3"
                name="doctor"
                value={formData.doctor}
                onChange={handleChange}
                required
            >

                <option value="">Select Doctor</option>

                {doctors.map((doctor) => (

                    <option
                        key={doctor._id}
                        value={doctor._id}
                    >

                        {doctor.name}

                    </option>

                ))}

            </select>

            <input
                type="date"
                className="form-control mb-3"
                name="appointmentDate"
                value={formData.appointmentDate}
                onChange={handleChange}
                required
            />

            <input
                className="form-control mb-3"
                name="appointmentTime"
                placeholder="10:30 AM"
                value={formData.appointmentTime}
                onChange={handleChange}
                required
            />

            <input
                className="form-control mb-3"
                name="reason"
                placeholder="Reason"
                value={formData.reason}
                onChange={handleChange}
            />

            <select
                className="form-control mb-3"
                name="status"
                value={formData.status}
                onChange={handleChange}
            >

                <option>Scheduled</option>
                <option>Completed</option>
                <option>Cancelled</option>

            </select>

            <button
                className="btn btn-success"
                type="submit"
            >

                {buttonText}

            </button>

        </form>

    );

}

export default AppointmentForm;