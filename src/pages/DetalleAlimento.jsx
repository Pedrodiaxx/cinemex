import { useParams } from "react-router-dom"
import { FOODS } from "../data/foods"

function DetalleAlimento() {
  const { id } = useParams()
  const food = FOODS.find((item) => item.id === id)

  if (!food) {
    return (
      <main style={{ maxWidth: 900, margin: "0 auto", padding: 20 }}>
        <h2>Alimento no encontrado</h2>
        <p>No existe un alimento con ese identificador.</p>
      </main>
    )
  }

  return (
    <main style={{ padding: "24px", maxWidth: "900px", margin: "0 auto" }}>
      <h2>{food.title}</h2>

      <img
        src={food.image}
        alt={food.title}
        onError={(e) => {
          e.currentTarget.onerror = null
          e.currentTarget.src = "https://picsum.photos/1200/500?random=88"
        }}
        style={{
          width: "100%",
          borderRadius: "12px",
          margin: "16px 0",
          height: 420,
          objectFit: "cover"
        }}
      />

      <div
        style={{
          display: "grid",
          gap: 10,
          padding: 16,
          borderRadius: 16,
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.10)"
        }}
      >
        <p style={{ margin: 0 }}>
          <strong>Categoría:</strong> {food.category}
        </p>
        <p style={{ margin: 0 }}>
          <strong>Precio:</strong> {food.price}
        </p>
        <p style={{ margin: 0, color: "rgba(255,255,255,0.78)", lineHeight: 1.7 }}>
          {food.desc}
        </p>
      </div>
    </main>
  )
}

export default DetalleAlimento