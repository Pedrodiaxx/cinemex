import { useState } from "react"
import { useNavigate } from "react-router-dom"
import MovieCard from "../components/MovieCard"
import { MOVIES } from "../data/movies"

function Cartelera() {
  const [favoritos, setFavoritos] = useState([])
  const [activeId, setActiveId] = useState(null)
  const navigate = useNavigate()

  const toggleFavorito = (movie) => {
    const existe = favoritos.some((m) => m.id === movie.id)

    if (existe) {
      setFavoritos(favoritos.filter((m) => m.id !== movie.id))
    } else {
      setFavoritos([...favoritos, movie])
    }
  }

  const abrirDetalle = (movie) => {
    navigate(`/pelicula/${movie.id}`)
  }

  return (
    <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px" }}>
      <h2 style={{ marginBottom: 10 }}>Cartelera</h2>

      <div style={{ marginBottom: 16, color: "rgba(255,255,255,0.75)" }}>
        <strong>Favoritos:</strong>{" "}
        {favoritos.length === 0
          ? "Aún no agregas favoritas"
          : favoritos.map((m) => m.title).join(", ")}
      </div>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "16px"
        }}
      >
        {MOVIES.map((movie) => {
          const esFavorito = favoritos.some((m) => m.id === movie.id)
          const esActivo = activeId === movie.id

          return (
            <div
              key={movie.id}
              style={{
                borderRadius: 16,
                outline: esActivo ? "3px solid rgba(90,170,216,0.55)" : "none"
              }}
              onClick={() => setActiveId(movie.id)}
            >
              <MovieCard
                title={`${movie.title}${esFavorito ? " ⭐" : ""}`}
                image={movie.image}
                onVerDetalle={() => abrirDetalle(movie)}
              />

              <div style={{ textAlign: "center", marginTop: 10 }}>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleFavorito(movie)
                  }}
                  style={{
                    padding: "10px 14px",
                    borderRadius: 12,
                    cursor: "pointer",
                    background: esFavorito
                      ? "rgba(255,193,7,0.25)"
                      : "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "rgba(255,255,255,0.90)",
                    fontWeight: 700
                  }}
                >
                  {esFavorito ? "Quitar de favoritos" : "Agregar a favoritos"}
                </button>
              </div>
            </div>
          )
        })}
      </section>
    </main>
  )
}

export default Cartelera