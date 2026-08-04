function PatientForm({

    formData,

    handleChange,

    handleSubmit,

    buttonText

}) {

    return (

        <form onSubmit={handleSubmit}>

            <h4 className="mb-3">

                Personal Information <span className="text-danger ms-1">*</span>

            </h4>

            <input
                className="form-control mb-3"
                placeholder="Patient Name" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
            />

            <input
                type="date"
                className="form-control mb-3"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                required
            />

            <select
                className="form-control mb-3"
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

            <select
                className="form-control mb-3"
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

            <h4 className="mt-4 mb-3">

                Contact <span className="text-danger ms-1">*</span>

            </h4>

            <input
                className="form-control mb-3"
                placeholder="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
            />

            <textarea
                className="form-control mb-3"
                placeholder="Address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
            />

            <h4 className="mt-4 mb-3">

                Identification

                <span className="text-danger ms-1">*</span>

            </h4>

            <select
                className="form-control mb-3"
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

            <input
                className="form-control mb-3"
                placeholder="ID Proof Number"
                name="idProofNumber"
                value={formData.idProofNumber}
                onChange={handleChange}
                required
            />

            <h4 className="mt-4 mb-3">

                Medical

            </h4>

            <input
                type="number"
                className="form-control mb-3"
                placeholder="Height (cm)"
                name="height"
                value={formData.height}
                onChange={handleChange}
            />

            <input
                type="number"
                className="form-control mb-3"
                placeholder="Weight (kg)"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
            />

            <input
                className="form-control mb-3"
                placeholder="Allergies"
                name="allergies"
                value={formData.allergies}
                onChange={handleChange}
            />

            <select
                className="form-control mb-4"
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

            <button
                className="btn btn-success"
                type="submit"
            >

                {buttonText}

            </button>

        </form>

    );

}

export default PatientForm;