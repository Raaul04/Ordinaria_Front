'use client'
import { useEffect, useState } from "react"
import "./styles.css"

const statuses = ["Alive", "Dead", "unknown"]

type FiltradorStatusProps = {
    CambioStatus: (status: string) => void
}

const FiltradorStatus = ({ CambioStatus }: FiltradorStatusProps) => {
    const [status, setStatus] = useState<(typeof statuses)[number]>("Alive")

    
    useEffect(() => {
        CambioStatus(status)
    }, [status, CambioStatus])

    const toggleStatus = () => {
        setStatus((currentStatus) =>
            currentStatus === "Alive"
                ? "Dead"
                : currentStatus === "Dead"
                    ? "unknown"
                    : "Alive"
        )
    }

    return (
        <div className="FiltradorStatus">
            <button
                className="btnFiltroStatus"
                onClick={toggleStatus}
                type="button"
            >
                Status: {status}
            </button>
        </div>
    )
}

export default FiltradorStatus