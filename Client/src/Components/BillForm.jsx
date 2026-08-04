function BillForm({

    formData,

    patients,

    handleChange,

    handleSubmit,

    buttonText

}) {

    return (

        <form onSubmit={handleSubmit}>

            <div className="mb-3">

                <label>Patient</label>

                <select
                    className="form-control"
                    name="patient"
                    value={formData.patient}
                    onChange={handleChange}
                    required
                >

                    <option value="">
                        Select Patient
                    </option>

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

            <div className="mb-3">

                <label>Consultation Fee <span className="text-danger ms-1">*</span> </label>

                <input
                    type="number"
                    className="form-control"
                    name="consultationFee"
                    value={formData.consultationFee}
                    onChange={handleChange}
                />

            </div>

            <div className="mb-3">

                <label>Medicine Fee</label>

                <input
                    type="number"
                    className="form-control"
                    name="medicineFee"
                    value={formData.medicineFee}
                    onChange={handleChange}
                />

            </div>

            <div className="mb-3">

                <label>Lab Fee</label>

                <input
                    type="number"
                    className="form-control"
                    name="labFee"
                    value={formData.labFee}
                    onChange={handleChange}
                />

            </div>

            <div className="mb-3">

                <label>Other Charges</label>

                <input
                    type="number"
                    className="form-control"
                    name="otherCharges"
                    value={formData.otherCharges}
                    onChange={handleChange}
                />

            </div>

            <div className="mb-3">

                <label>Payment Status <span className="text-danger ms-1">*</span></label>

                <select
                    className="form-control"
                    name="paymentStatus"
                    value={formData.paymentStatus}
                    onChange={handleChange}
                >

                    <option>Pending</option>

                    <option>Paid</option>

                </select>

            </div>

            <div className="mb-3">

                <label>Remarks</label>

                <textarea
                    className="form-control"
                    name="remarks"
                    value={formData.remarks}
                    onChange={handleChange}
                />

            </div>

            <button
                type="submit"
                className="btn btn-success"
            >

                {buttonText}

            </button>

        </form>

    );

}

export default BillForm;