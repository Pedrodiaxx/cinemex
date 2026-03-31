function Footer() {
  return (
    <footer
      style={{
        marginTop: 40,
        padding: "30px 20px",
        background: "rgba(0,0,0,0.45)",
        borderTop: "1px solid rgba(255,255,255,0.08)"
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))",
          gap: 20
        }}
      >

        {/* Contacto */}
        <div>
          <h4>Contacto</h4>
          <p style={{ color: "rgba(255,255,255,0.70)" }}>
            Atención telefónica
          </p>
          <strong>55 5257-6969</strong>

          <div style={{ display: "flex", gap: 16, marginTop: 10 }}>
            <img
              src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/facebook.svg"
              alt="Facebook"
              style={{ width: 20, filter: "invert(1)", opacity: 0.8 }}
            />

            <img
              src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/instagram.svg"
              alt="Instagram"
              style={{ width: 20, filter: "invert(1)", opacity: 0.8 }}
            />

            <img
              src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/x.svg"
              alt="Twitter"
              style={{ width: 20, filter: "invert(1)", opacity: 0.8 }}
            />

            <img
              src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/youtube.svg"
              alt="YouTube"
              style={{ width: 20, filter: "invert(1)", opacity: 0.8 }}
            />
          </div>
        </div>

        {/* Navegación */}
        <div>
            <h4>Información</h4>
            <p>Sobre Pedrini Cinema</p>
            <p>Términos y condiciones</p>
            <p>Política de precios</p>
            <p>Política de reembolsos</p>
            <p>Aviso de privacidad</p>
</div>

        {/* Apps */}
        <div>
          <h4>Descarga la app</h4>

          <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="App Store"
              style={{ height: 40 }}
            />

            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
              style={{ height: 40 }}
            />
          </div>
        </div>

      </div>

      <p
        style={{
          marginTop: 25,
          textAlign: "center",
          fontSize: 13,
          color: "rgba(255,255,255,0.55)"
        }}
      >
        © 2026 Pedrini Cinema – Proyecto académico React
      </p>
    </footer>
  )
}

export default Footer