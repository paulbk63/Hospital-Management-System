import { useState } from "react";
import { useNavigate } from "react-router-dom";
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

            <h2 className="mb-4">

                Add Patient

            </h2>

            <PatientForm
                formData={formData}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                buttonText="Save Patient"
            />

        </MainLayout>

    );

}

export default AddPatient;