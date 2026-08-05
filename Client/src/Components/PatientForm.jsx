function PatientForm({
    formData,
    handleChange,
    handleSubmit,
    buttonText
}) {
    return (
        <form onSubmit={handleSubmit} className="hms-form">
            <h4 className="hms-form-section">
                Personal Information <span className="required">*</span>
            </h4>
            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Patient Name <span className="required">*</span></label>
                    <input
                        className="form-control"
                        placeholder="Patient Name" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Date of Birth <span className="required">*</span></label>
                    <input
                        type="date"
                        className="form-control"
                        name="dob"
                        value={formData.dob}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>
            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Gender <span className="required">*</span></label>
                    <select
                        className="form-select"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Blood Group <span className="required">*</span></label>
                    <select
                        className="form-select"
                        name="bloodGroup"
                        value={formData.bloodGroup}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Blood Group</option>
                        <option>A+</option>
                        <option>A-</option>
                        <option>B+</option>
                        <option>B-</option>
                        <option>AB+</option>
                        <option>AB-</option>
                        <option>O+</option>
                        <option>O-</option>
                    </select>
                </div>
            </div>

            <h4 className="hms-form-section">
                Contact <span className="required">*</span>
            </h4>
            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Phone <span className="required">*</span></label>
                    <input
                        className="form-control"
                        placeholder="Phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Address <span className="required">*</span></label>
                    <textarea
                        className="form-control"
                        placeholder="Address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>

            <h4 className="hms-form-section">
                Identification <span className="required">*</span>
            </h4>
            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">ID Proof Type <span className="required">*</span></label>
                    <select
                        className="form-select"
                        name="idProofType"
                        value={formData.idProofType}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select ID Proof</option>
                        <option>Aadhaar</option>
                        <option>Passport</option>
                        <option>Driving Licence</option>
                        <option>Voter Id</option>
                    </select>
                </div>
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">ID Proof Number <span className="required">*</span></label>
                    <input
                        className="form-control"
                        placeholder="ID Proof Number"
                        name="idProofNumber"
                        value={formData.idProofNumber}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>

            <h4 className="hms-form-section">
                Medical
            </h4>
            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Height (cm)</label>
                    <input
                        type="number"
                        className="form-control"
                        placeholder="Height (cm)"
                        name="height"
                        value={formData.height}
                        onChange={handleChange}
                    />
                </div>
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Weight (kg)</label>
                    <input
                        type="number"
                        className="form-control"
                        placeholder="Weight (kg)"
                        name="weight"
                        value={formData.weight}
                        onChange={handleChange}
                    />
                </div>
            </div>
            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Allergies</label>
                    <input
                        className="form-control"
                        placeholder="Allergies"
                        name="allergies"
                        value={formData.allergies}
                        onChange={handleChange}
                    />
                </div>
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Marital Status</label>
                    <select
                        className="form-select"
                        name="maritalStatus"
                        value={formData.maritalStatus}
                        onChange={handleChange}
                    >
                        <option value="">Marital Status</option>
                        <option>Single</option>
                        <option>Married</option>
                        <option>Divorced</option>
                        <option>Widowed</option>
                    </select>
                </div>
            </div>

            <button
                className="hms-btn-primary mt-3"
                type="submit"
            >
                {buttonText}
            </button>
        </form>
    );
}

export default PatientForm;