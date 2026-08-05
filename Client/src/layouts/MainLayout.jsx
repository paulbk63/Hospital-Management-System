import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function MainLayout({ children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const closeSidebar = () => setIsSidebarOpen(false);

    return (

        <div className="d-flex">

            <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

            {isSidebarOpen && (
                <button
                    type="button"
                    className="hms-sidebar-backdrop"
                    aria-label="Close navigation menu"
                    onClick={closeSidebar}
                />
            )}

            <div className="hms-content">

                <Navbar onMenuToggle={() => setIsSidebarOpen((open) => !open)} />

                <div className="hms-content-body">

                    {children}

                </div>

            </div>

        </div>

    );

}

export default MainLayout;
