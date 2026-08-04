import MainLayout from "../layouts/MainLayout";
import MedicineForm from "../components/MedicineForm";

function EditMedicine() {

    return (

        <MainLayout>

            <h2 className="fw-bold mb-4">

                Edit Medicine

            </h2>

            <MedicineForm isEdit={true} />

        </MainLayout>

    );

}

export default EditMedicine;