import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";

function MedicineForm({ isEdit = false }) {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [manufacturer, setManufacturer] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [expiryDate, setExpiryDate] = useState("");
    const { id } = useParams();

    useEffect(() => {
        if (isEdit) {
            fetchMedicine();
        }
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const medicineData = {
                name,
                category,
                manufacturer,
                price,
                stock,
                expiryDate
            };
            if (isEdit) {
                await api.put(
                    `/medicines/${id}`,
                    medicineData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );
                toast.success("Medicine updated successfully");
            } else {
                await api.post(
                    "/medicines",
                    medicineData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );
                toast.success("Medicine added successfully");
            }
            navigate("/medicines");
        } catch (error) {
            console.error(error);
            toast.error(
                error.response?.data?.message ||
                "Unable to add medicine"
            );
        }
    };

    const fetchMedicine = async () => {
        try {
            const token = localStorage.getItem("token");
            const response = await api.get(
                `/medicines/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            const medicine = response.data.data;
            setName(medicine.name);
            setCategory(medicine.category);
            setManufacturer(medicine.manufacturer);
            setPrice(medicine.price);
            setStock(medicine.stock);
            setExpiryDate(
                medicine.expiryDate.substring(0, 10)
            );
        } catch (error) {
            console.error(error);
            toast.error("Unable to load medicine");
        }
    };

    return (
        <div className="hms-card">
            <div className="card-body">
                <form onSubmit={handleSubmit} className="hms-form">
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="hms-form-label">
                                Medicine Name <span className="required">*</span>
                            </label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Medicine Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="hms-form-label">
                                Category <span className="required">*</span>
                            </label>
                            <select
                                className="form-select"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                required
                            >
                                <option value="">Select Category</option>
                                <option>Tablet</option>
                                <option>Capsule</option>
                                <option>Syrup</option>
                                <option>Injection</option>
                                <option>Ointment</option>
                                <option>Drops</option>
                                <option>Inhaler</option>
                            </select>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-12 mb-3">
                            <label className="hms-form-label">
                                Manufacturer
                            </label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Manufacturer"
                                value={manufacturer}
                                onChange={(e) => setManufacturer(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="hms-form-label">
                                Price <span className="required">*</span>
                            </label>
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                className="form-control"
                                placeholder="Price"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                required
                            />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="hms-form-label">
                                Stock
                            </label>
                            <input
                                type="number"
                                min="0"
                                className="form-control"
                                placeholder="Stock"
                                value={stock}
                                onChange={(e) => setStock(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-6 mb-4">
                            <label className="hms-form-label">
                                Expiry Date <span className="required">*</span>
                            </label>
                            <input
                                type="date"
                                className="form-control"
                                value={expiryDate}
                                onChange={(e) => setExpiryDate(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="hms-btn-primary">
                        {isEdit ? "Update Medicine" : "Save Medicine"}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default MedicineForm;