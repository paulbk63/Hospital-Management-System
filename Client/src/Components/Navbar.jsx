function Navbar() {

    const today = new Date().toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (

        <div className="hms-topbar">

            <h4>
                <i className="bi bi-building me-2" style={{ color: 'var(--hms-primary-light)' }}></i>
                Hospital Management System
            </h4>

            <div className="hms-topbar-right">
                <span>
                    <i className="bi bi-calendar3 me-1"></i>
                    {today}
                </span>
                <span>
                    <i className="bi bi-person-circle me-1"></i>
                    Welcome, Admin
                </span>
            </div>

        </div>

    );

}

export default Navbar;