import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import PatientForm from "../components/PatientForm";
import api from "../services/api";

function EditPatient() {

    const navigate = useNavigate();

    const { id } = useParams();

    const [formData, setFormData] = useState({
        // patient fields
    });

    useEffect(() => {

        // Fetch patient by ID
        fetchPatient();

    }, []);

    const handleChange = () => {

        // Update state

    };

    const handleSubmit = async () => {

        // Update patient

    };


    const fetchPatient = async () => {

        const token = localStorage.getItem("token");

        const response = await api.get(
            `/patients/${id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setFormData(response.data.data);

    };

    return (

        <MainLayout>

            <h2>Edit Patient</h2>

            <PatientForm
                formData={formData}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                buttonText="Update Patient"
            />

        </MainLayout>

    );

}

export default EditPatient;