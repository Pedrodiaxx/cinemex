import Carousel from "../components/Carousel"
import { useEffect, useMemo, useState } from "react"

function Home() {
  const [promos, setPromos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [search, setSearch] = useState("")

  const cargarPromos = () => {
    setLoading(true)
    setError("")

    fetch("https://jsonplaceholder.typicode.com/posts?_limit=8")
      .then((response) => {
        if (!response.ok) throw new Error("Error al cargar datos")
        return response.json()
      })
      .then((data) => {
        setPromos(data)
        setLoading(false)
      })
      .catch(() => {
        setError("No se pudieron cargar las promociones. Intenta de nuevo.")
        setLoading(false)
      })
  }

  useEffect(() => {
    cargarPromos()
  }, [])

  const promosFiltradas = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return promos
    return promos.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.body.toLowerCase().includes(q)
    )
  }, [promos, search])

  return (
    <main style={{ maxWidth: 1200, margin: "0 auto", padding: 16 }}>
      <Carousel />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "wrap",
          marginTop: 20
        }}
      >
        <div>
          <h2 style={{ marginBottom: 6 }}>Inicio</h2>
          <p style={{ marginTop: 0, color: "rgba(255,255,255,0.70)" }}>
            Promociones / Noticias
          </p>
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar promos..."
            style={{
              padding: 12,
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.12)",
              background: "rgba(255,255,255,0.06)",
              color: "white",
              minWidth: 220
            }}
          />

          <button
            onClick={cargarPromos}
            style={{
              padding: "12px 14px",
              borderRadius: 12,
              cursor: "pointer",
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.92)",
              fontWeight: 700
            }}
          >
            Recargar
          </button>
        </div>
      </div>

      {loading && <p>Cargando...</p>}

      {!loading && error && (
        <div
          style={{
            marginTop: 12,
            padding: 14,
            borderRadius: 14,
            background: "rgba(255, 0, 0, 0.10)",
            border: "1px solid rgba(255, 0, 0, 0.25)"
          }}
        >
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          <p style={{ color: "rgba(255,255,255,0.65)", marginTop: 10 }}>
            Mostrando: <strong>{promosFiltradas.length}</strong> elemento(s)
          </p>

          <section
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 16,
              marginTop: 12
            }}
          >
            {promosFiltradas.map((p) => (
              <article
                key={p.id}
                style={{
                  padding: 14,
                  borderRadius: 16,
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.10)"
                }}
              >
                <p
                  style={{
                    margin: "0 0 6px",
                    color: "rgba(255,193,7,0.95)",
                    fontWeight: 800
                  }}
                >
                  Promo #{p.id}
                </p>

                <h3 style={{ marginTop: 0, marginBottom: 8 }}>
                  {p.title}
                </h3>

                <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.6 }}>
                  {p.body}
                </p>
              </article>
            ))}
          </section>
        </>
      )}
    </main>
  )
}

export default Home