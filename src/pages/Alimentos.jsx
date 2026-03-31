import { useState } from "react"
import { useNavigate } from "react-router-dom"
import MovieCard from "../components/MovieCard"
import { FOODS } from "../data/foods"

function Alimentos() {
  const [activeFood, setActiveFood] = useState(null)
  const navigate = useNavigate()

  const abrirDetalle = (food) => {
    navigate(`/alimento/${food.id}`)
  }

  return (
    <main style={{ padding: "22px 16px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 26 }}>Alimentos 🍟</h2>
          <p style={{ margin: "6px 0 0", color: "rgba(255,255,255,0.70)" }}>
            Snacks clásicos para tu función.
          </p>

          {activeFood && (
            <p style={{ margin: "10px 0 0", color: "rgba(255,255,255,0.75)" }}>
              <strong>Seleccionado:</strong> {activeFood}
            </p>
          )}
        </div>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "18px"
          }}
        >
          {FOODS.map((food) => (
            <div
              key={food.id}
              onClick={() => setActiveFood(food.title)}
              style={{
                borderRadius: 16,
                outline:
                  activeFood === food.title
                    ? "3px solid rgba(255,193,7,0.35)"
                    : "none"
              }}
            >
              <MovieCard
                title={food.title}
                image={food.image}
                onVerDetalle={() => abrirDetalle(food)}
              />
            </div>
          ))}
        </section>
      </div>
    </main>
  )
}

export default Alimentos