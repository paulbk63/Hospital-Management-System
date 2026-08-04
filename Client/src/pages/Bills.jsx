import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";
import { toast } from "react-toastify";
import { generateInvoice } from "../utils/pdfGenerator";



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

        }

        catch (error) {

            console.error(error);

            toast.error("Unable to load bills");

        }

        finally {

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

        }

        catch (error) {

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

                <h3>Loading Bills...</h3>

            </MainLayout>

        );

    }

    return (

        <MainLayout>

            <div className="d-flex justify-content-between mb-3">

                <h2>Billing</h2>

                <button

                    className="btn btn-success"

                    onClick={() => navigate("/bills/add")}

                >

                    Add Bill

                </button>

            </div>

            <div className="row mb-3">

                <div className="col-md-5">

                    <input

                        className="form-control"

                        placeholder="Search Bill..."

                        value={search}

                        onChange={(e) => setSearch(e.target.value)}

                    />

                </div>

            </div>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>Bill No</th>

                        <th> Bill Date</th>

                        <th>Patient</th>

                        <th>Total</th>

                        <th>Status</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {filteredBills.length === 0 ? (

                        <tr>

                            <td colSpan="5" className="text-center">

                                No Bills Found

                            </td>

                        </tr>

                    ) : (

                        filteredBills.map((bill) => (

                            <tr key={bill._id}>

                                <td>{new Date(bill.createdAt).toLocaleDateString()} </td>

                                <td>{bill.billNumber}</td>

                                <td>{bill.patient?.name}</td>

                                <td>₹ {bill.totalAmount}</td>

                                <td>

                                    <span

                                        className={`badge ${bill.paymentStatus === "Paid"

                                                ? "bg-success"

                                                : "bg-warning text-dark"

                                            }`}

                                    >

                                        {bill.paymentStatus}

                                    </span>

                                </td>

                                <td>

                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        onClick={() => navigate(`/bills/edit/${bill._id}`)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm me-2"
                                        onClick={() => deleteBill(bill._id)}
                                    >
                                        Delete
                                    </button>

                                    <button
                                        className="btn btn-primary btn-sm"
                                        onClick={() => generateInvoice(bill)}
                                    >
                                        <i className="bi bi-file-earmark-pdf me-1"></i>

                                        Invoice
                                    </button>

                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </MainLayout>

    );

}

export default Bills;   