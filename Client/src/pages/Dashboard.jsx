import MainLayout from "../layouts/MainLayout";

function Dashboard() {

    return (

        <MainLayout>

            <h2 className="mb-4">

                Dashboard

            </h2>

            <div className="row">

                <div className="col-md-4">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h5>Total Patients</h5>

                            <h2>0</h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h5>Total Doctors</h5>

                            <h2>0</h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h5>Appointments</h5>

                            <h2>0</h2>

                        </div>

                    </div>

                </div>

            </div>

        </MainLayout>

    );

}

export default Dashboard;