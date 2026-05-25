'use client'
import { useState } from "react"
import "./styles.css"

const genders = ["Female", "Male", "Genderless", "unknown"]


type FiltradorGeneroProps = {
    CambioGenero: (status: string) => void
}

const FiltradorGenero = ({CambioGenero }: FiltradorGeneroProps) => {
        const [gender, setGender] = useState<(typeof genders)[number]>("Male")
    
    const toggleGender = () => {
        const nextGender =
            gender === "Female"
                ? "Male"
                : gender === "Male"
                    ? "Genderless"
                    : gender === "Genderless"
                        ? "unknown"
                        : "Female"
        setGender(nextGender)
        CambioGenero(nextGender)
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