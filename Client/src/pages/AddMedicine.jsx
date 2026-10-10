import MainLayout from "../layouts/MainLayout";
import MedicineForm from "../Components/MedicineForm";
import { Link } from "react-router-dom";

function AddMedicine() {

    return (

        <MainLayout>

            <div className="hms-page-header">
                <h2 className="m-0">
                    <i className="bi bi-capsule me-2"></i>
                    Add Medicine
                </h2>
                <Link to="/medicines" className="hms-btn-outline">
                    <i className="bi bi-arrow-left"></i> Back
                </Link>
            </div>

            <MedicineForm />

        </MainLayout>

    );

}

export default AddMedicine;
