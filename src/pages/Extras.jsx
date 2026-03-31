import { useNavigate } from "react-router-dom"
import MovieCard from "../components/MovieCard"
import { EXTRAS_DATA } from "../data/extras"

function Extras() {
  const navigate = useNavigate()

  const abrirDetalle = (extra) => {
    navigate(`/extra/${extra.id}`)
  }

  return (
    <main style={{ padding: "22px 16px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 26 }}>Extras ✨</h2>
          <p style={{ margin: "6px 0 0", color: "rgba(255,255,255,0.70)" }}>
            Dulcería, VIP, promos y coleccionables.
          </p>
        </div>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "18px"
          }}
        >
          {EXTRAS_DATA.map((extra) => (
            <MovieCard
              key={extra.id}
              title={extra.title}
              image={extra.image}
              onVerDetalle={() => abrirDetalle(extra)}
            />
          ))}
        </section>
      </div>
    </main>
  )
}

export default Extras