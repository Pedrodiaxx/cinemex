import { useParams } from "react-router-dom"
import { EXTRAS_DATA } from "../data/extras"

function DetalleExtra() {
  const { id } = useParams()
  const extra = EXTRAS_DATA.find((item) => item.id === id)

  if (!extra) {
    return (
      <main style={{ maxWidth: 900, margin: "0 auto", padding: 20 }}>
        <h2>Extra no encontrado</h2>
        <p>No existe un extra con ese identificador.</p>
      </main>
    )
  }

  return (
    <main style={{ padding: "24px", maxWidth: "900px", margin: "0 auto" }}>
      <h2>{extra.title}</h2>

      <img
        src={extra.image}
        alt={extra.title}
        onError={(e) => {
          e.currentTarget.onerror = null
          e.currentTarget.src = "https://picsum.photos/1200/500?random=77"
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
          <strong>Tipo:</strong> {extra.type}
        </p>
        <p style={{ margin: 0, color: "rgba(255,255,255,0.78)", lineHeight: 1.7 }}>
          {extra.desc}
        </p>
      </div>
    </main>
  )
}

export default DetalleExtra