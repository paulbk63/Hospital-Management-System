import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import PatientForm from "../components/PatientForm";
import api from "../services/api";
import { toast } from "react-toastify";

function EditPatient() {
    const navigate = useNavigate();
    const { id } = useParams();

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

    useEffect(() => {
        fetchPatient();
    }, []);

    const formatDateForInput = (date) =>
        date ? date.substring(0, 10) : "";

    const fetchPatient = async () => {
        try {
            const token = localStorage.getItem("token");
            const response = await api.get(
                `/patients/gety/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setFormData({
                ...response.data.data,
                dob: formatDateForInput(response.data.data.dob)
            });
        } catch (error) {
            console.error(error);
            toast.error("Unable to load patient");
        }
    };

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
            await api.put(
                `/patients/gety/${id}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            toast.success("Patient Updated Successfully");
            navigate("/patients");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Update Failed"
            );
        }
    };

    return (
        <MainLayout>
            <div className="hms-page-header d-flex justify-content-between align-items-center mb-4">
                <h2 className="m-0">
                    <i className="bi bi-person-lines-fill me-2"></i> 
                    Edit Patient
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
                        buttonText="Update Patient"
                    />
                </div>
            </div>
        </MainLayout>
    );
}

export default EditPatient;
