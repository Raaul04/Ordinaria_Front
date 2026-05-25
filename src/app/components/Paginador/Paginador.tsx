import "./styles.css"

const Paginador = (
    { next, prev, page, totalPages, setPage }:
        {
            next: boolean, prev: boolean, page: number, totalPages: number, setPage: (page: number) => void
        }
) => {

    const posiblePags = [1, 2, 3, totalPages - 2, totalPages - 1, totalPages, page]

    const paginitas: number[] = []

    posiblePags.forEach((currentPage) => {
        if (currentPage < 1 || currentPage > totalPages) {
            return
        }

        if (!paginitas.includes(currentPage)) {
            paginitas.push(currentPage)
        }
    })

    paginitas.sort((firstPage, secondPage) => firstPage - secondPage)

    return (
        <div className="paginadorContainer">
            {prev && <button onClick={(e) => {
                setPage(page - 1)
            }}>{"<"}</button>
            }

            <div className="ContainerPaginitas">
                {paginitas.map((currentPage) => (
                    <button
                        key={currentPage}
                        onClick={() => setPage(currentPage)}
                        disabled={currentPage === page}
                    >
                        {currentPage}
                    </button>
                ))}
            </div>

            {next && <button onClick={(e) => {
                setPage(page + 1)
            }}>{">"}</button>
            }

        </div>
    )
}

export default Paginador