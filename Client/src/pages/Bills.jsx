import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";
import { toast } from "react-toastify";
import { generateInvoice } from "../utils/pdfGenerator";
import LoadingSpinner from "../components/LoadingSpinner";

function Bills() {
    const navigate = useNavigate();
    const [bills, setBills] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBills();
    }, []);

    const fetchBills = async () => {
        try {
            const token = localStorage.getItem("token");
            const response = await api.get(
                "/bills",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            setBills(response.data.data);
        } catch (error) {
            console.error(error);
            toast.error("Unable to load bills");
        } finally {
            setLoading(false);
        }
    };

    const deleteBill = async (id) => {
        if (!window.confirm("Delete this bill?")) return;

        try {
            const token = localStorage.getItem("token");
            await api.delete(
                `/bills/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            toast.success("Bill Deleted");
            fetchBills();
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Delete Failed"
            );
        }
    };

    const filteredBills = bills.filter((bill) =>
        bill.billNumber.toLowerCase().includes(search.toLowerCase()) ||
        bill.patient?.name.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) {
        return (
            <MainLayout>
                <LoadingSpinner />
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className="hms-page-header">
                <div className="d-flex align-items-center">
                    <i className="bi bi-receipt fs-3 me-2 text-primary"></i>
                    <h2 className="mb-0">Billing</h2>
                </div>
                <button
                    className="btn hms-btn-primary"
                    onClick={() => navigate("/bills/add")}
                >
                    Add Bill
                </button>
            </div>

            <div className="row mb-4">
                <div className="col-md-5">
                    <div className="hms-search-wrapper">
                        <i className="bi bi-search hms-search-icon"></i>
                        <input
                            className="hms-search-input form-control"
                            aria-label="Search bills"
                            placeholder="Search Bill..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {filteredBills.length === 0 ? (
                <div className="hms-empty-state">
                    <i className="bi bi-inbox text-muted fs-1 mb-3"></i>
                    <p>No Bills Found</p>
                </div>
            ) : (
                <div className="hms-table-container">
                    <table className="hms-table table">
                        <thead>
                            <tr>
                                <th>Bill No</th>
                                <th>Bill Date</th>
                                <th>Patient</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredBills.map((bill) => (
                                <tr key={bill._id}>
                                    <td>{bill.billNumber}</td>
                                    <td>{new Date(bill.createdAt).toLocaleDateString()}</td>
                                    <td>{bill.patient?.name}</td>
                                    <td>₹ {bill.totalAmount}</td>
                                    <td>
                                        <span className={`hms-badge ${
                                            bill.paymentStatus === "Paid" ? "hms-badge-success" : "hms-badge-warning"
                                        }`}>
                                            {bill.paymentStatus}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            className="hms-action-btn edit me-2"
                                            type="button"
                                            aria-label="Edit bill"
                                            title="Edit bill"
                                            onClick={() => navigate(`/bills/edit/${bill._id}`)}
                                        >
                                            <i className="bi bi-pencil-square"></i>
                                        </button>
                                        <button
                                            className="hms-action-btn delete me-2"
                                            type="button"
                                            aria-label="Delete bill"
                                            title="Delete bill"
                                            onClick={() => deleteBill(bill._id)}
                                        >
                                            <i className="bi bi-trash"></i>
                                        </button>
                                        <button
                                            className="hms-action-btn pdf"
                                            type="button"
                                            aria-label="Download bill PDF"
                                            title="Download bill PDF"
                                            onClick={() => generateInvoice(bill)}
                                        >
                                            <i className="bi bi-file-earmark-pdf"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </MainLayout>
    );
}

export default Bills;
