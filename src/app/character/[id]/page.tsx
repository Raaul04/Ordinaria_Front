'use client'

import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { CharacterS } from "@/app/types/types"
import api from "@/api/api"
import "./page.css"


const CharacterId=()=>{
    
    const router=useRouter()
    const {id}=useParams()
    const [character,setcharacter]=useState<CharacterS|null>(null)
    const[loading,setLoading]=useState<boolean>(true)

    useEffect(()=>{
        if(!id) return

        api.get(`/character/${id}`)
        .then((e)=>{
            setcharacter(e.data)
        })
        .finally(()=>{
            setLoading(false)
        })
        
    },[id])
    
    if(loading){
        return <h1>Loading...</h1>

    }

     if (!character) {
        return <h1>Cargando Personaje...</h1>
    }
    return(
        <div className="IDCHARD">
            <h1>{character.name}</h1>
            <p>-Genero: {character.gender}</p>
            <p>-Status: {character.status}</p>
            <p>-Especie {character.species}</p>
            <p>-Id: {character.id}</p>
            <p>-Origen: {character.origin.name}</p>
            <p>-Location: {character.location.name}</p>

            <button className="buttonId"onClick={()=>router.back()}>Volver Atras</button>

            
        </div>
    )
}

export default CharacterId