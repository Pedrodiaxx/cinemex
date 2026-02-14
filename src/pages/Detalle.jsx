function Detalle() {
  return (
    <main style={{ padding: "26px 16px" }}>
      <div
        style={{
          maxWidth: "920px",
          margin: "0 auto",
          border: "1px solid rgba(255,255,255,0.10)",
          background: "rgba(255,255,255,0.06)",
          borderRadius: "18px",
          overflow: "hidden",
          boxShadow: "0 18px 40px rgba(0,0,0,0.30)"
        }}
      >
        <div style={{ padding: "18px 18px 0" }}>
          <h2 style={{ margin: 0, fontSize: 26 }}>Y ESTO? 🎥</h2>
          <p style={{ margin: "8px 0 14px", color: "rgba(255,255,255,0.70)" }}>
            Vista de detalle (demo).
          </p>
        </div>

        <img
  src="https://m.media-amazon.com/images/M/MV5BODRmZDVmNzYtZTk2Ni00Y2QzLWEyZDAtMWZlZTU2ZDA0MDA5XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg"
  alt="Nombre de la película"
  loading="lazy"
  referrerPolicy="no-referrer"
  onError={(e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src =
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80";
  }}
  style={{
    width: "100%",
    height: "420px",
    objectFit: "cover",
    display: "block",
  }}
/>


        <div style={{ padding: "18px" }}>
          <h3 style={{ margin: "0 0 10px" }}>Sinopsis</h3>
          <p style={{ margin: 0, color: "rgba(255,255,255,0.78)", lineHeight: 1.7 }}>
            SIPNOSIS
          </p>
        </div>
      </div>
    </main>
  );
}

export default Detalle;
