function Promociones() {
  const promos = [
    {
      id: 1,
      titulo: "2x1 en boletos",
      descripcion: "Promoción válida los martes en funciones seleccionadas."
    },
    {
      id: 2,
      titulo: "Combo familiar",
      descripcion: "Incluye palomitas grandes, dos refrescos y nachos."
    },
    {
      id: 3,
      titulo: "Descuento estudiantil",
      descripcion: "Presenta tu credencial para obtener precio especial."
    }
  ]

  return (
    <main style={{ maxWidth: 1200, margin: "0 auto", padding: 16 }}>
      <h2 style={{ marginBottom: 8 }}>Promociones</h2>
      <p style={{ color: "rgba(255,255,255,0.75)", marginBottom: 20 }}>
        En esta sección se presentan ofertas y beneficios especiales disponibles
        dentro de la plataforma de cine.
      </p>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 16
        }}
      >
        {promos.map((promo) => (
          <article
            key={promo.id}
            style={{
              padding: 16,
              borderRadius: 16,
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.10)"
            }}
          >
            <h3 style={{ marginTop: 0 }}>{promo.titulo}</h3>
            <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.6 }}>
              {promo.descripcion}
            </p>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Promociones