'use client'
import { CharacterS } from "@/app/types/types";
import "./styles.css"
import { useRouter } from "next/navigation";

const CharacterCard=({character}:{character:CharacterS})=>{
    const router=useRouter()
    return( 
        
        <div className="ContainerChard">
            <img src={character.image} alt={character.name}></img>
            <div className="AtribChard">
                <h1>{character.name}</h1>
                <p>{character.status}</p>
                <p>{character.gender}</p>
            </div>
                  <button className="buttonShow" onClick={() => router.push(`/character/${character.id}`)}>
                    Ver detalle 
                </button>

        </div>
    )

}

export default CharacterCard