function DoctorForm({
    formData,
    handleChange,
    handleSubmit,
    buttonText
}) {
    return (
        <form onSubmit={handleSubmit} className="hms-form">
            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Doctor Name <span className="required">*</span></label>
                    <input
                        className="form-control"
                        placeholder="Doctor Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Specialization <span className="required">*</span></label>
                    <input
                        className="form-control"
                        placeholder="Specialization"
                        name="specialization"
                        value={formData.specialization}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>
            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Department <span className="required">*</span></label>
                    <input
                        className="form-control"
                        placeholder="Department"
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Qualification <span className="required">*</span></label>
                    <input
                        className="form-control"
                        placeholder="Qualification"
                        name="qualification"
                        value={formData.qualification}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>
            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Experience (Years)</label>
                    <input
                        type="number"
                        className="form-control"
                        placeholder="Experience (Years)"
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                    />
                </div>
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
            </div>
            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Email <span className="required">*</span></label>
                    <input
                        type="email"
                        className="form-control"
                        placeholder="Email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Consultation Fee</label>
                    <input
                        type="number"
                        className="form-control"
                        placeholder="Consultation Fee"
                        name="consultationFee"
                        value={formData.consultationFee}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <div className="form-check mb-4">
                <input
                    className="form-check-input"
                    type="checkbox"
                    name="availability"
                    id="availabilityCheck"
                    checked={formData.availability}
                    onChange={(e) =>
                        handleChange({
                            target: {
                                name: "availability",
                                value: e.target.checked
                            }
                        })
                    }
                />
                <label className="form-check-label hms-form-label mb-0" htmlFor="availabilityCheck">
                    Available
                </label>
            </div>

            <button
                className="hms-btn-primary"
                type="submit"
            >
                {buttonText}
            </button>
        </form>
    );
}

export default DoctorForm;