import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";
import { toast } from "react-toastify";

function Medicines() {

    const [medicines, setMedicines] = useState([]);
    const [search, setSearch] = useState("");



    const deleteMedicine = async (id) => {

        if (!window.confirm("Are you sure you want to delete this medicine?")) {

            return;

        }

        try {

            const token = localStorage.getItem("token");

            await api.delete(

                `/medicines/${id}`,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            toast.success("Medicine deleted successfully");

            fetchMedicines();

        }

        catch (error) {

            console.error(error);

            toast.error("Unable to delete medicine");

        }

    };




    const filteredMedicines = medicines.filter((medicine) =>

    medicine.name?.toLowerCase().includes(

        search.toLowerCase()

    )

);


    useEffect(() => {

        fetchMedicines();


    }, []);





    const fetchMedicines = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get(

                "/medicines",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setMedicines(response.data.data);

        }

        catch (error) {

            console.error(error);

            toast.error("Unable to fetch medicines");

        }

    };

    return (

        <MainLayout>


            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="fw-bold">

                    Medicine Management

                </h2>

                <Link

                    to="/medicines/add"

                    className="btn btn-success"

                >

                    Add Medicine

                </Link>

            </div>

            <input

                type="text"

                className="form-control mb-3"

                placeholder="Search Medicine"

                value={search}

                onChange={(e) => setSearch(e.target.value)}

            />

            <div className="table-responsive">

                <table className="table table-bordered table-hover align-middle">

                    <thead className="table-dark">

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

                                        {

                                            medicine.stock === 0 ?

                                                (

                                                    <span className="badge bg-danger">

                                                        Out of Stock

                                                    </span>

                                                )

                                                :

                                                medicine.stock <= 10 ?

                                                    (

                                                        <span className="badge bg-warning text-dark">

                                                            Low Stock ({medicine.stock})

                                                        </span>

                                                    )

                                                    :

                                                    (

                                                        <span className="badge bg-success">

                                                            In Stock ({medicine.stock})

                                                        </span>

                                                    )

                                        }

                                    </td>

                                    <td>

                                        {new Date(

                                            medicine.expiryDate

                                        ).toLocaleDateString()}

                                    </td>

                                    <td>

                                        <Link

                                            to={`/medicines/edit/${medicine._id}`}

                                            className="btn btn-primary btn-sm me-2"

                                        >

                                            Edit

                                        </Link>

                                        <button

                                            className="btn btn-danger btn-sm"

                                            onClick={() => deleteMedicine(medicine._id)}

                                        >

                                            Delete

                                        </button>

                                    </td>

                                </tr>

                            ))}

                            {filteredMedicines.length === 0 && (

                                <tr>

                                    <td
                                        colSpan="7"
                                        className="text-center"
                                    >

                                        No medicines found.

                                    </td>

                                </tr>

                            )}

                        </tbody>
                    

                </table>

            </div>

        </MainLayout>

    );

}

export default Medicines;

