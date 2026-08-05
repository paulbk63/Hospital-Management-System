function BillForm({
    formData,
    patients,
    handleChange,
    handleSubmit,
    buttonText
}) {
    return (
        <form onSubmit={handleSubmit} className="hms-form">
            <h4 className="hms-form-section">Patient Information</h4>
            <div className="mb-4">
                <label className="hms-form-label">Patient <span className="required">*</span></label>
                <select
                    className="form-select"
                    name="patient"
                    value={formData.patient}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Patient</option>
                    {patients.map((patient) => (
                        <option
                            key={patient._id}
                            value={patient._id}
                        >
                            {patient.name}
                        </option>
                    ))}
                </select>
            </div>

            <h4 className="hms-form-section">Fee Details</h4>
            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Consultation Fee <span className="required">*</span></label>
                    <input
                        type="number"
                        className="form-control"
                        name="consultationFee"
                        value={formData.consultationFee}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Medicine Fee</label>
                    <input
                        type="number"
                        className="form-control"
                        name="medicineFee"
                        value={formData.medicineFee}
                        onChange={handleChange}
                    />
                </div>
            </div>
            <div className="row mb-2">
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Lab Fee</label>
                    <input
                        type="number"
                        className="form-control"
                        name="labFee"
                        value={formData.labFee}
                        onChange={handleChange}
                    />
                </div>
                <div className="col-md-6 mb-3">
                    <label className="hms-form-label">Other Charges</label>
                    <input
                        type="number"
                        className="form-control"
                        name="otherCharges"
                        value={formData.otherCharges}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <h4 className="hms-form-section">Payment Details</h4>
            <div className="mb-3">
                <label className="hms-form-label">Payment Status <span className="required">*</span></label>
                <select
                    className="form-select"
                    name="paymentStatus"
                    value={formData.paymentStatus}
                    onChange={handleChange}
                    required
                >
                    <option>Pending</option>
                    <option>Paid</option>
                </select>
            </div>
            <div className="mb-4">
                <label className="hms-form-label">Remarks</label>
                <textarea
                    className="form-control"
                    name="remarks"
                    value={formData.remarks}
                    onChange={handleChange}
                    placeholder="Any remarks"
                />
            </div>

            <button
                type="submit"
                className="hms-btn-primary"
            >
                {buttonText}
            </button>
        </form>
    );
}

export default BillForm;