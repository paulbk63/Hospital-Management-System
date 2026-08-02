import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";
import PatientForm from "../components/PatientForm";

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

    });;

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

            alert("Patient Added Successfully");

            navigate("/patients");

        } catch (error) {

            alert(error.response?.data?.message || "Failed");

        }

    };

    return (

        <MainLayout>

            <h2 className="mb-4">Add Patient</h2>

            <form onSubmit={handleSubmit}>

                <input
                    className="form-control mb-3"
                    placeholder="Patient Name"
                    name="name"
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    type="date"
                    name="dob"
                    onChange={handleChange}
                />

                <select
                    className="form-control mb-3"
                    name="gender"
                    onChange={handleChange}
                >
                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                </select>

                <select
                    className="form-control mb-3"
                    name="bloodGroup"
                    onChange={handleChange}

                >
                    <option value="">Select Blood Group</option>
                    <option>A+</option>
                    <option>A-</option>
                    <option>B+</option>
                    <option>B-</option>
                    <option>AB+</option>
                    <option>AB-</option>
                    <option>O+</option>
                    <option>O-</option>
                </select>

                <input
                    className="form-control mb-3"
                    placeholder="Phone"
                    name="phone"
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    placeholder="Address"
                    name="address"
                    onChange={handleChange}
                />

                <select
                    className="form-control mb-3"
                    name="maritalStatus"
                    value={formData.maritalStatus}
                    onChange={handleChange}
                >

                    <option value="">Select Status</option>

                    <option>Single</option>

                    <option>Married</option>

                    <option>Divorced</option>

                    <option>Widowed</option>

                </select>

                <select
                    className="form-control mb-3"
                    name="idProofType"
                    value={formData.idProofType}
                    onChange={handleChange}
                >

                    <option value="">Select ID Proof</option>

                    <option>Aadhaar</option>

                    <option>Passport</option>

                    <option>Driving Licence</option>

                    <option>Voter Id</option>

                </select>

                <input

                    className="form-control mb-3"

                    placeholder="ID Proof Number"

                    name="idProofNumber"

                    value={formData.idProofNumber}

                    onChange={handleChange}

                />

                <input

                    type="number"

                    className="form-control mb-3"

                    placeholder="Height (cm)"

                    name="height"

                    value={formData.height}

                    onChange={handleChange}

                />



                <input

                    type="number"

                    className="form-control mb-3"

                    placeholder="Weight (kg)"

                    name="weight"

                    value={formData.weight}

                    onChange={handleChange}

                />



                <input

                    className="form-control mb-3"

                    placeholder="Allergies"

                    name="allergies"

                    value={formData.allergies}

                    onChange={handleChange}

                />

                <button
                    type="submit"
                    className="btn btn-success"
                >
                    Save Patient
                </button>


                <PatientForm
                    formData={formData}
                    handleChange={handleChange}
                    handleSubmit={handleSubmit}
                    buttonText="Save Patient"
                />

            </form>


        </MainLayout>

    );

}

export default AddPatient;