import MainLayout from "../layouts/MainLayout";
import MedicineForm from "../components/MedicineForm";
import { Link } from "react-router-dom";

function EditMedicine() {

    return (

        <MainLayout>

            <div className="hms-page-header">
                <h2 className="m-0">
                    <i className="bi bi-pencil-square me-2"></i>
                    Edit Medicine
                </h2>
                <Link to="/medicines" className="hms-btn-outline">
                    <i className="bi bi-arrow-left"></i> Back
                </Link>
            </div>

            <MedicineForm isEdit={true} />

        </MainLayout>

    );

}

export default EditMedicine;
