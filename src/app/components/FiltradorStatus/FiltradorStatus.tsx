'use client'
import { useState } from "react"
import "./styles.css"

const statuses = ["Alive", "Dead", "unknown"]

type FiltradorStatusProps = {
    CambioStatus: (status: string) => void
}

const FiltradorStatus = ({ CambioStatus }: FiltradorStatusProps) => {
    const [status, setStatus] = useState<(typeof statuses)[number]>("Alive")

    
    const toggleStatus = () => {
        const nextStatus =
            status === "Alive"
                ? "Dead"
                : status === "Dead"
                    ? "unknown"
                    : "Alive"
        setStatus(nextStatus)
        CambioStatus(nextStatus)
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