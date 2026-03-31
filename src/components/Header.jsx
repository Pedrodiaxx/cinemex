import { NavLink } from "react-router-dom"

function Header() {
  const navBtn = {
    padding: "10px 14px",
    borderRadius: "12px",
    cursor: "pointer",
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.12)",
    color: "rgba(255,255,255,0.92)",
    fontWeight: 700,
    letterSpacing: "0.2px",
    textDecoration: "none",
    transition: "all 140ms ease"
  }

  return (
    <header
      style={{
        width: "100%",
        boxSizing: "border-box",
        position: "sticky",
        top: 0,
        zIndex: 50,
        backdropFilter: "blur(10px)",
        background:
          "linear-gradient(180deg, rgba(11,18,32,0.92) 0%, rgba(11,18,32,0.55) 100%)",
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
          <NavLink
            to="/"
            style={({ isActive }) => ({
              ...navBtn,
              background: isActive ? "rgba(255,255,255,0.16)" : navBtn.background,
              border: isActive
                ? "1px solid rgba(255,255,255,0.28)"
                : navBtn.border
            })}
          >
            Inicio
          </NavLink>

          <NavLink
            to="/cartelera"
            style={({ isActive }) => ({
              ...navBtn,
              background: isActive ? "rgba(255,255,255,0.16)" : navBtn.background,
              border: isActive
                ? "1px solid rgba(255,255,255,0.28)"
                : navBtn.border
            })}
          >
            Cartelera
          </NavLink>

          <NavLink
            to="/alimentos"
            style={({ isActive }) => ({
              ...navBtn,
              background: isActive ? "rgba(255,255,255,0.16)" : navBtn.background,
              border: isActive
                ? "1px solid rgba(255,255,255,0.28)"
                : navBtn.border
            })}
          >
            Alimentos
          </NavLink>

          <NavLink
            to="/extras"
            style={({ isActive }) => ({
              ...navBtn,
              background: isActive ? "rgba(255,255,255,0.16)" : navBtn.background,
              border: isActive
                ? "1px solid rgba(255,255,255,0.28)"
                : navBtn.border
            })}
          >
            Extras
          </NavLink>

          <NavLink
            to="/promociones"
            style={({ isActive }) => ({
              ...navBtn,
              background: isActive ? "rgba(255,255,255,0.16)" : navBtn.background,
              border: isActive
                ? "1px solid rgba(255,255,255,0.28)"
                : navBtn.border
            })}
          >
            Promociones
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Header