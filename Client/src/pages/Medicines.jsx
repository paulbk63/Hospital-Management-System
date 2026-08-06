import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";
import { toast } from "react-toastify";
import Pagination from "../components/Pagination";

function Medicines() {
    const [medicines, setMedicines] = useState([]);
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const [totalPages, setTotalPages] = useState(1);
    const navigate = useNavigate();

    useEffect(() => {
        fetchMedicines();
    }, [currentPage, search]);

    const fetchMedicines = async () => {
        try {
            
            const response = await api.get(
                `/medicines?page=${currentPage}&limit=10&search=${encodeURIComponent(search.trim())}`
            );
            setMedicines(response.data.data);
            setTotalPages(
                response.data.pagination.totalPages
            );
        } catch (error) {
            console.error(error);
            toast.error("Unable to fetch medicines");
        }
    };

    const deleteMedicine = async (id) => {
        if (!window.confirm("Are you sure you want to delete this medicine?")) {
            return;
        }

        try {
            
            await api.delete(
                `/medicines/${id}`
            );
            toast.success("Medicine deleted successfully");
            fetchMedicines();
        } catch (error) {
            console.error(error);
            toast.error("Unable to delete medicine");
        }
    };

    const filteredMedicines = medicines;

    return (
        <MainLayout>
            <div className="hms-page-header">
                <div className="d-flex align-items-center">
                    <i className="bi bi-capsule fs-3 me-2 text-primary"></i>
                    <h2 className="mb-0">Medicine Management</h2>
                </div>
                <button
                    className="btn hms-btn-primary"
                    onClick={() => navigate("/medicines/add")}
                >
                    Add Medicine
                </button>
            </div>

            <div className="row mb-4">
                <div className="col-md-5">
                    <div className="hms-search-wrapper">
                        <i className="bi bi-search hms-search-icon"></i>
                        <input
                            type="text"
                            className="hms-search-input form-control"
                            aria-label="Search medicines"
                            placeholder="Search Medicine"
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setCurrentPage(1);
                            }}
                        />
                    </div>
                </div>
            </div>

            {filteredMedicines.length === 0 ? (
                <div className="hms-empty-state">
                    <i className="bi bi-inbox text-muted fs-1 mb-3"></i>
                    <p>No medicines found.</p>
                </div>
            ) : (
                <div className="hms-table-container">
                    <table className="hms-table table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Manufacturer</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Expiry</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredMedicines.map((medicine) => (
                                <tr key={medicine._id}>
                                    <td>{medicine.name}</td>
                                    <td>{medicine.category}</td>
                                    <td>{medicine.manufacturer}</td>
                                    <td>₹ {medicine.price.toFixed(2)}</td>
                                    <td>
                                        {medicine.stock === 0 ? (
                                            <span className="hms-badge hms-badge-danger">
                                                Out of Stock
                                            </span>
                                        ) : medicine.stock <= 10 ? (
                                            <span className="hms-badge hms-badge-warning">
                                                Low Stock ({medicine.stock})
                                            </span>
                                        ) : (
                                            <span className="hms-badge hms-badge-success">
                                                In Stock ({medicine.stock})
                                            </span>
                                        )}
                                    </td>
                                    <td>
                                        {new Date(medicine.expiryDate).toLocaleDateString()}
                                    </td>
                                    <td>
                                        <button
                                            className="hms-action-btn edit me-2"
                                            type="button"
                                            aria-label={`Edit ${medicine.name}`}
                                            title="Edit medicine"
                                            onClick={() => navigate(`/medicines/edit/${medicine._id}`)}
                                        >
                                            <i className="bi bi-pencil-square"></i>
                                        </button>
                                        <button
                                            className="hms-action-btn delete"
                                            type="button"
                                            aria-label={`Delete ${medicine.name}`}
                                            title="Delete medicine"
                                            onClick={() => deleteMedicine(medicine._id)}
                                        >
                                            <i className="bi bi-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <Pagination

                        currentPage={currentPage}

                        totalPages={totalPages}

                        onPageChange={setCurrentPage}

                    />
                </div>
            )}
        </MainLayout>
    );
}

export default Medicines;
