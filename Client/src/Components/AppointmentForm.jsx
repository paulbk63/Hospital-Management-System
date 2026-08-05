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
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="hms-form">
            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Patient <span className="required">*</span></label>
                    <select
                        className="form-select"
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
                </div>
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Doctor <span className="required">*</span></label>
                    <select
                        className="form-select"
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
                </div>
            </div>

            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Appointment Date <span className="required">*</span></label>
                    <input
                        type="date"
                        className="form-control"
                        name="appointmentDate"
                        value={formData.appointmentDate}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Appointment Time <span className="required">*</span></label>
                    <input
                        className="form-control"
                        name="appointmentTime"
                        placeholder="10:30 AM"
                        value={formData.appointmentTime}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>

            <div className="row">
                <div className="col-md-12 mb-3">
                    <label className="hms-form-label">Reason</label>
                    <input
                        className="form-control"
                        name="reason"
                        placeholder="Reason for visit"
                        value={formData.reason}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <div className="row">
                <div className="col-md-6 mb-4">
                    <label className="hms-form-label">Status</label>
                    <select
                        className="form-select"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option>Scheduled</option>
                        <option>Completed</option>
                        <option>Cancelled</option>
                    </select>
                </div>
            </div>

            <button
                className="hms-btn-primary"
                type="submit"
            >
                {buttonText}
            </button>
        </form>
    );
}

export default AppointmentForm;