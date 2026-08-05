import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import BillForm from "../components/BillForm";
import api from "../services/api";
import { toast } from "react-toastify";

function AddBill() {

    const navigate = useNavigate();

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

            console.error(error);

            toast.error("Unable to load patients");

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

            await api.post(

                "/bills",

                formData,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            toast.success("Bill Created Successfully");

            navigate("/bills");

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to create bill"

            );

        }

    };

    return (

        <MainLayout>

            <div className="hms-page-header">
                <h2 className="m-0">
                    <i className="bi bi-receipt me-2"></i>
                    Add Bill
                </h2>
                <Link to="/bills" className="hms-btn-outline">
                    <i className="bi bi-arrow-left"></i> Back
                </Link>
            </div>

            <div className="hms-card">
                <div className="card-body">

            <BillForm

                formData={formData}

                patients={patients}

                handleChange={handleChange}

                handleSubmit={handleSubmit}

                buttonText="Save Bill"

                    />
                </div>
            </div>

        </MainLayout>

    );

}

export default AddBill;
