
'use client'
import "./page.css"
import { useCallback, useEffect, useState } from "react"
import CharacterCard from "./components/CharacterCard/CharacterCard"
import { ResultsCharacter } from "./types/types"
import api from "@/api/api"
import Paginador from "./components/Paginador/Paginador"
import FiltradorGenero from "./components/FiltradorGenero/FiltradorGenero"
import FiltradorStatus from "./components/FiltradorStatus/FiltradorStatus"

const Home = () => {

  const [personaje, setPersonaje] = useState<ResultsCharacter | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  const [search, setSearch] = useState<string>("")
  const [activeSearch, setActiveSearch] = useState<string>("")

  const [gender, setGender] = useState<string>("")
  const [status, setStatus] = useState<string>("")

  const [page, setPage] = useState(1)


  const getCharacter = async (currentPage = page, currentSearch = activeSearch, currentGender = gender, currentStatus = status) => {
    try {

      const query = currentSearch.trim()

      const params = [`page=${currentPage}`]

      if (query) {
        params.push(`name=${encodeURIComponent(query)}`)
      }

      if (currentGender) {
        params.push(`gender=${encodeURIComponent(currentGender)}`)
      }

      if (currentStatus) {
        params.push(`status=${encodeURIComponent(currentStatus)}`)
      }

      const urlCompleta = `/character/?${params.join("&")}`

      const response = await api.get(urlCompleta)

      setPersonaje(response.data)
      
    } catch (e) {
      setPersonaje(null)
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {

    getCharacter(page, activeSearch, gender, status)

  }, [page, activeSearch, gender, status])

  const handleGenderChange = useCallback((nextGender: string) => {
    setPage(1)
    setGender(nextGender)
  }, [])

  const handleStatusChange = useCallback((nextStatus: string) => {
    setPage(1)
    setStatus(nextStatus)
  }, [])


  if (loading) {
    return <h1>Loading...</h1>
  }

  return (
    <div className="HomeContainer">
      <h1>Home</h1>
      <FiltradorGenero
        CambioGenero={handleGenderChange}
      />
      <FiltradorStatus
        CambioStatus={handleStatusChange}
      />
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={e => {
          if (e.key === "Enter") {
            setPage(1)
            setActiveSearch(search)
          }
        }}
        placeholder="Buscar Personaje"

      />
      {personaje?.results.map((e) => (
        <div key={e.id}>
          <CharacterCard character={e} />
        </div>

      ))}
      
      <Paginador next={!!personaje?.info.next} prev={!!personaje?.info.prev} page={page} totalPages={personaje?.info.pages ?? 1} setPage={((e) => { setPage(e) })}></Paginador>

    </div>
  )
}

export default Home