import MainLayout from "../layouts/MainLayout";
import MedicineForm from "../components/MedicineForm";

function AddMedicine() {

    return (

        <MainLayout>

            <h2 className="fw-bold mb-4">

                Add Medicine

            </h2>

            <MedicineForm />

        </MainLayout>

    );

}

export default AddMedicine;