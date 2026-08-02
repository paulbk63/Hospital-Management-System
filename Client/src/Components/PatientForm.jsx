function PatientForm({
    formData,
    handleChange,
    handleSubmit,
    buttonText
}) {

    return (

        <form onSubmit={handleSubmit}>

            {/* All your existing inputs */}

            <button
                type="submit"
                className="btn btn-success"
            >
                {buttonText}
            </button>

        </form>

    );

}

export default PatientForm;