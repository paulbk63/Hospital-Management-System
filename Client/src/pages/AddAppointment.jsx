import { useState } from "react";
import { useNavigate } from "react-router-dom";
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

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed"

            );

        }

    };

    return (

        <MainLayout>

            <h2 className="mb-4">

                Add Appointment

            </h2>

            <AppointmentForm

                formData={formData}

                handleChange={handleChange}

                handleSubmit={handleSubmit}

                buttonText="Save Appointment"

            />

        </MainLayout>

    );

}

export default AddAppointment;