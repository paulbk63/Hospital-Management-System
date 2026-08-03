import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import DoctorForm from "../components/DoctorForm";
import api from "../services/api";
import { toast } from "react-toastify";


function AddPatient() {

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

            <h2 className="mb-4">

                Add Doctor

            </h2>

            <DoctorForm
                formData={formData}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                buttonText="Save Doctor"
            />

        </MainLayout>

    );

}

export default AddPatient;