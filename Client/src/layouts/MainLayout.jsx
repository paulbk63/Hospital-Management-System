import { useState } from "react";
import Sidebar from "../Components/Sidebar";
import Navbar from "../Components/Navbar";

function MainLayout({ children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const closeSidebar = () => setIsSidebarOpen(false);

    return (

        <div className="d-flex">

            <a className="hms-skip-link" href="#main-content">
                Skip to main content
            </a>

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

                <main id="main-content" className="hms-content-body" tabIndex="-1">

                    {children}

                </main>

            </div>

        </div>

    );

}

export default MainLayout;
