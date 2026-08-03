import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import AppointmentForm from "../components/AppointmentForm";
import api from "../services/api";
import { toast } from "react-toastify";


function EditAppointment() {

    const navigate = useNavigate();

    const { id } = useParams();

    const [formData, setFormData] = useState({

        patient: "",
        doctor: "",
        appointmentDate: "",
        appointmentTime: "",
        reason: "",
        status: "Scheduled"

    });

    useEffect(() => {

        fetchAppointment();

    }, []);

    const fetchAppointment = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get(

                `/appointments/gety/${id}`,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setFormData({

                ...response.data.data,

                patient: response.data.data.patient._id,

                doctor: response.data.data.doctor._id,

                appointmentDate:
                    response.data.data.appointmentDate.substring(0,10)

            });

        }

        catch (error) {

            console.error(error);

            toast.error("Unable to load appointment");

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

                `/appointments/gety/${id}`,

                formData,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            toast.success("Appointment Updated Successfully");

            navigate("/appointments");

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Update Failed"

            );

        }

    };

    return (

        <MainLayout>

            <h2 className="mb-4">

                Edit Appointment

            </h2>

            <AppointmentForm

                formData={formData}

                handleChange={handleChange}

                handleSubmit={handleSubmit}

                buttonText="Update Appointment"

            />

        </MainLayout>

    );

}

export default EditAppointment;