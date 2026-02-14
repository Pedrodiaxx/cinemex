function Header({ cambiarVista }) {
  const navBtn = {
    padding: "10px 14px",
    borderRadius: "12px",
    cursor: "pointer",
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.12)",
    color: "rgba(255,255,255,0.92)",
    fontWeight: 700,
    letterSpacing: "0.2px",
    transition: "transform 140ms ease, background 140ms ease, border 140ms ease"
  };

  const onEnter = (e) => {
    e.currentTarget.style.transform = "translateY(-1px)";
    e.currentTarget.style.background = "rgba(255,255,255,0.12)";
    e.currentTarget.style.border = "1px solid rgba(255,255,255,0.18)";
  };
  const onLeave = (e) => {
    e.currentTarget.style.transform = "translateY(0px)";
    e.currentTarget.style.background = "rgba(255,255,255,0.08)";
    e.currentTarget.style.border = "1px solid rgba(255,255,255,0.12)";
  };

  return (
    <header
      style={{
        width: "100%",
        boxSizing: "border-box",
        position: "sticky",
        top: 0,
        zIndex: 50,
        backdropFilter: "blur(10px)",
        background: "linear-gradient(180deg, rgba(11,18,32,0.92) 0%, rgba(11,18,32,0.55) 100%)",
        borderBottom: "1px solid rgba(255,255,255,0.10)"
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 24px",
          maxWidth: "1400px",
          margin: "0 auto",
          gap: "16px"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 12,
              background: "linear-gradient(135deg, #5aaad8 0%, #ffc107 100%)",
              boxShadow: "0 10px 20px rgba(0,0,0,0.25)"
            }}
          />
          <div>
            <h1 style={{ margin: 0, fontSize: "20px", lineHeight: 1.1 }}>
              Pedrini
            </h1>
            <p style={{ margin: 0, color: "rgba(255,255,255,0.65)", fontSize: 12 }}>
              Cine • Cartelera • Snacks
            </p>
          </div>
        </div>

        <nav style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <button
            style={navBtn}
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
            onClick={() => cambiarVista("home")}
          >
            Inicio
          </button>

          <button
            style={navBtn}
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
            onClick={() => cambiarVista("cartelera")}
          >
            Cartelera
          </button>

          <button
            style={navBtn}
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
            onClick={() => cambiarVista("alimentos")}
          >
            Alimentos
          </button>

          <button
            style={navBtn}
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
            onClick={() => cambiarVista("extras")}
          >
            Extras
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
