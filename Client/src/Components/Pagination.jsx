function Pagination({

    currentPage,

    totalPages,

    onPageChange

}) {

    return (

        <div className="d-flex justify-content-center align-items-center mt-4">

            <button

                className="btn btn-outline-primary me-2"

                disabled={currentPage === 1}

                onClick={() => onPageChange(currentPage - 1)}

            >

                ◀ Previous

            </button>

            {

                [...Array(totalPages)].map((_, index) => (

                    <button

                        key={index}

                        className={`btn mx-1 ${currentPage === index + 1

                            ? "btn-primary"

                            : "btn-outline-primary"

                            }`}

                        onClick={() => onPageChange(index + 1)}

                    >

                        {index + 1}

                    </button>

                ))

            }

            <button

                className="btn btn-outline-primary ms-2"

                disabled={currentPage === totalPages}

                onClick={() => onPageChange(currentPage + 1)}

            >

                Next ▶

            </button>

        </div>

    );

}

export default Pagination;