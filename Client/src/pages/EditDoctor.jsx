import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import DoctorForm from "../components/DoctorForm";
import api from "../services/api";
import { toast } from "react-toastify";

function EditDoctor() {
    const navigate = useNavigate();
    const { id } = useParams();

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

    useEffect(() => {
        fetchDoctor();
    }, []);

    const fetchDoctor = async () => {
        try {
            const token = localStorage.getItem("token");
            const response = await api.get(
                `/doctors/gety/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            setFormData(response.data.data);
        } catch (error) {
            console.error(error);
            toast.error("Unable to load doctor");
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
                `/doctors/gety/${id}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            toast.success("Doctor Details Updated Successfully");
            navigate("/doctors");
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
                    <i className="bi bi-pencil-square me-2"></i> 
                    Edit Doctor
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
                        buttonText="Update Doctor"
                    />
                </div>
            </div>
        </MainLayout>
    );
}

export default EditDoctor;
