import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function MainLayout({ children }) {

    return (

        <div className="d-flex">

            <Sidebar />

            <div className="hms-content">

                <Navbar />

                <div className="hms-content-body">

                    {children}

                </div>

            </div>

        </div>

    );

}

export default MainLayout;