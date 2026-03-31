import { useState } from "react"
import { useParams } from "react-router-dom"
import { MOVIES } from "../data/movies"

function Detalle() {
  const { id } = useParams()
  const item = MOVIES.find((movie) => movie.id === Number(id))

  const [showDesc, setShowDesc] = useState(true)
  const [form, setForm] = useState({
    nombre: "",
    boletos: ""
  })
  const [enviado, setEnviado] = useState(null)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setEnviado(form)
  }

  if (!item) {
    return (
      <main style={{ maxWidth: 800, margin: "0 auto", padding: 20 }}>
        <h2>Película no encontrada</h2>
        <p>No existe una película con ese identificador.</p>
      </main>
    )
  }

  return (
    <main style={{ padding: "24px", maxWidth: "900px", margin: "0 auto" }}>
      <h2>{item.title}</h2>

      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={(e) => {
          e.currentTarget.onerror = null
          e.currentTarget.src =
            "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80"
        }}
        style={{
          width: "100%",
          borderRadius: "12px",
          margin: "16px 0",
          height: 420,
          objectFit: "cover"
        }}
      />

      <button
        onClick={() => setShowDesc(!showDesc)}
        style={{
          padding: "10px 14px",
          borderRadius: 12,
          cursor: "pointer",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.12)",
          color: "rgba(255,255,255,0.90)",
          fontWeight: 700,
          marginBottom: 12
        }}
      >
        {showDesc ? "Ocultar descripción" : "Mostrar descripción"}
      </button>

      {showDesc && (
        <p style={{ color: "rgba(255,255,255,0.78)", lineHeight: 1.7 }}>
          {item.desc || "Sin descripción por el momento."}
        </p>
      )}

      <hr style={{ borderColor: "rgba(255,255,255,0.10)", margin: "22px 0" }} />

      <h3>Formulario (simulación de interacción)</h3>
      <p style={{ color: "rgba(255,255,255,0.70)", marginTop: 6 }}>
        Este formulario está controlado con <strong>useState</strong> y utiliza
        <strong> onChange</strong> y <strong>onSubmit</strong>.
      </p>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
        <input
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          placeholder="Tu nombre"
          style={{
            padding: 12,
            borderRadius: 12,
            border: "1px solid rgba(255,255,255,0.12)",
            background: "rgba(255,255,255,0.06)",
            color: "white"
          }}
        />

        <input
          name="boletos"
          value={form.boletos}
          onChange={handleChange}
          placeholder="Cantidad de boletos"
          type="number"
          min="1"
          style={{
            padding: 12,
            borderRadius: 12,
            border: "1px solid rgba(255,255,255,0.12)",
            background: "rgba(255,255,255,0.06)",
            color: "white"
          }}
        />

        <button
          type="submit"
          style={{
            padding: "12px 16px",
            borderRadius: 12,
            cursor: "pointer",
            background:
              "linear-gradient(180deg, #ffd34a 0%, #ffc107 55%, #f0a500 100%)",
            border: "1px solid rgba(255,255,255,0.18)",
            fontWeight: 900
          }}
        >
          Confirmar compra
        </button>
      </form>

      {enviado && (
        <div
          style={{
            marginTop: 16,
            padding: 14,
            borderRadius: 14,
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.10)"
          }}
        >
          <h4 style={{ marginTop: 0 }}>Datos capturados</h4>
          <p style={{ margin: 0 }}>
            <strong>Nombre:</strong> {enviado.nombre}
          </p>
          <p style={{ margin: 0 }}>
            <strong>Boletos:</strong> {enviado.boletos}
          </p>
        </div>
      )}
    </main>
  )
}

export default Detalle