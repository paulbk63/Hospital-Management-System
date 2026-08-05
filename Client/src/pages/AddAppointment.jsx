import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import AppointmentForm from "../components/AppointmentForm";
import api from "../services/api";
import { toast } from "react-toastify";

function AddAppointment() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        patient: "",
        doctor: "",
        appointmentDate: "",
        appointmentTime: "",
        reason: "",
        status: "Scheduled"
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            await api.post(
                "/appointments/register",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            toast.success("Appointment Added Successfully");
            navigate("/appointments");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed"
            );
        }
    };

    return (
        <MainLayout>
            <div className="hms-page-header d-flex justify-content-between align-items-center mb-4">
                <h2 className="m-0">
                    <i className="bi bi-calendar-plus me-2"></i> 
                    Add Appointment
                </h2>
                <Link to="/appointments" className="hms-btn-outline">
                    <i className="bi bi-arrow-left"></i> Back
                </Link>
            </div>

            <div className="hms-card">
                <div className="card-body">
                    <AppointmentForm
                        formData={formData}
                        handleChange={handleChange}
                        handleSubmit={handleSubmit}
                        buttonText="Save Appointment"
                    />
                </div>
            </div>
        </MainLayout>
    );
}

export default AddAppointment;
