import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import DoctorForm from "../components/DoctorForm";
import api from "../services/api";
import { toast } from "react-toastify";

function AddDoctor() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        specialization: "",
        department: "",
        qualification: "",
        experience: "",
        phone: "",
        email: "",
        consultationFee: "",
        availability: true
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
                "/doctors/register",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            toast.success("Doctor Added Successfully");
            navigate("/doctors");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to Add Doctor");
        }
    };

    return (
        <MainLayout>
            <div className="hms-page-header d-flex justify-content-between align-items-center mb-4">
                <h2 className="m-0">
                    <i className="bi bi-plus-square-fill me-2"></i> 
                    Add Doctor
                </h2>
                <Link to="/doctors" className="hms-btn-outline">
                    <i className="bi bi-arrow-left"></i> Back
                </Link>
            </div>

            <div className="hms-card">
                <div className="card-body">
                    <DoctorForm
                        formData={formData}
                        handleChange={handleChange}
                        handleSubmit={handleSubmit}
                        buttonText="Save Doctor"
                    />
                </div>
            </div>
        </MainLayout>
    );
}

export default AddDoctor;
