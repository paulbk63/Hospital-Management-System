import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import BillForm from "../components/BillForm";
import api from "../services/api";
import { toast } from "react-toastify";

function EditBill() {

    const navigate = useNavigate();

    const { id } = useParams();

    const [patients, setPatients] = useState([]);

    const [formData, setFormData] = useState({

        patient: "",

        consultationFee: 0,

        medicineFee: 0,

        labFee: 0,

        otherCharges: 0,

        paymentStatus: "Pending",

        remarks: ""

    });

    useEffect(() => {

        fetchPatients();

        fetchBill();

    }, []);

    const fetchPatients = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get(

                "/patients/gety",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setPatients(response.data.data);

        }

        catch (error) {

            toast.error("Unable to load patients");

        }

    };

    const fetchBill = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get(

                `/bills/${id}`,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setFormData({

                patient: response.data.data.patient._id,

                consultationFee: response.data.data.consultationFee,

                medicineFee: response.data.data.medicineFee,

                labFee: response.data.data.labFee,

                otherCharges: response.data.data.otherCharges,

                paymentStatus: response.data.data.paymentStatus,

                remarks: response.data.data.remarks

            });

        }

        catch (error) {

            toast.error("Unable to load bill");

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

                `/bills/${id}`,

                formData,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            toast.success("Bill Updated Successfully");

            navigate("/bills");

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

                Edit Bill

            </h2>

            <BillForm

                formData={formData}

                patients={patients}

                handleChange={handleChange}

                handleSubmit={handleSubmit}

                buttonText="Update Bill"

            />

        </MainLayout>

    );

}

export default EditBill;