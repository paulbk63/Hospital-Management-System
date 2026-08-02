function DoctorForm({

    formData,

    handleChange,

    handleSubmit,

    buttonText

}) {

    return (

        <form onSubmit={handleSubmit}>

            <input
                className="form-control mb-3"
                placeholder="Doctor Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
            />

            <input
                className="form-control mb-3"
                placeholder="Specialization"
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                required
            />

            <input
                className="form-control mb-3"
                placeholder="Department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
            />

            <input
                className="form-control mb-3"
                placeholder="Qualification"
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
                required
            />

            <input
                type="number"
                className="form-control mb-3"
                placeholder="Experience (Years)"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
            />

            <input
                className="form-control mb-3"
                placeholder="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
            />

            <input
                type="email"
                className="form-control mb-3"
                placeholder="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
            />

            <input
                type="number"
                className="form-control mb-3"
                placeholder="Consultation Fee"
                name="consultationFee"
                value={formData.consultationFee}
                onChange={handleChange}
            />

            <div className="form-check mb-3">

                <input
                    className="form-check-input"
                    type="checkbox"
                    name="availability"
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

                <label className="form-check-label">

                    Available

                </label>

            </div>

            <button
                className="btn btn-success"
                type="submit"
            >

                {buttonText}

            </button>

        </form>

    );

}

export default DoctorForm;