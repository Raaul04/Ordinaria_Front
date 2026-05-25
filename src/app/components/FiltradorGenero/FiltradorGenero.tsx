'use client'
import { useEffect, useState } from "react"
import "./styles.css"

const genders = ["Female", "Male", "Genderless", "unknown"]


type FiltradorGeneroProps = {
    CambioGenero: (status: string) => void
}

const FiltradorGenero = ({CambioGenero }: FiltradorGeneroProps) => {
        const [gender, setGender] = useState<(typeof genders)[number]>("Male")
    
        useEffect(() => {
            CambioGenero(gender)
        }, [gender, CambioGenero])

    const toggleGender = () => {
        setGender((currentGender) =>
            currentGender === "Female"
                ? "Male"
                : currentGender === "Male"
                    ? "Genderless"
                    : currentGender === "Genderless"
                        ? "unknown"
                        : "Female"
        )
    }

    return (
        <div className="FiltradorContainer">
             <button
                className="btnFiltro"
                onClick={toggleGender}
                type="button"
            >
                Gender: {gender}
            </button>
        </div>
    )
}

export default FiltradorGenero