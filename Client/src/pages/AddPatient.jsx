import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import PatientForm from "../components/PatientForm";
import api from "../services/api";
import { toast } from "react-toastify";

function AddPatient() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        dob: "",
        gender: "",
        bloodGroup: "",
        phone: "",
        address: "",
        maritalStatus: "",
        idProofType: "",
        idProofNumber: "",
        height: "",
        weight: "",
        allergies: ""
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
                "/patients/register",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            toast.success("Patient Added Successfully");
            navigate("/patients");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to Add Patient");
        }
    };

    return (
        <MainLayout>
            <div className="hms-page-header d-flex justify-content-between align-items-center mb-4">
                <h2 className="m-0">
                    <i className="bi bi-person-plus-fill me-2"></i> 
                    Add Patient
                </h2>
                <Link to="/patients" className="hms-btn-outline">
                    <i className="bi bi-arrow-left"></i> Back
                </Link>
            </div>

            <div className="hms-card">
                <div className="card-body">
                    <PatientForm
                        formData={formData}
                        handleChange={handleChange}
                        handleSubmit={handleSubmit}
                        buttonText="Save Patient"
                    />
                </div>
            </div>
        </MainLayout>
    );
}

export default AddPatient;
