import Button from "./Button";

function MovieCard({ title, image, onVerDetalle }) {
  return (
    <div
      style={{
        border: "1px solid rgba(255,255,255,0.10)",
        borderRadius: "18px",
        overflow: "hidden",
        background: "rgba(255,255,255,0.06)",
        boxShadow: "0 10px 26px rgba(0,0,0,0.28)",
        transition: "transform 160ms ease, box-shadow 160ms ease, border 160ms ease"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 16px 34px rgba(0,0,0,0.38)";
        e.currentTarget.style.border = "1px solid rgba(255,255,255,0.16)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0px)";
        e.currentTarget.style.boxShadow = "0 10px 26px rgba(0,0,0,0.28)";
        e.currentTarget.style.border = "1px solid rgba(255,255,255,0.10)";
      }}
    >
      <div style={{ position: "relative" }}>
        <img
          src={image}
          alt={title}
          style={{
            width: "100%",
            height: "320px",
            objectFit: "cover",
            display: "block",
            filter: "saturate(1.05) contrast(1.05)"
          }}
        />

        {/* Overlay para que el título se vea más "cine" */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.10) 0%, rgba(0,0,0,0.65) 92%)"
          }}
        />

        <h3
          style={{
            position: "absolute",
            left: 14,
            right: 14,
            bottom: 12,
            margin: 0,
            fontSize: 18,
            letterSpacing: "0.2px",
            textShadow: "0 10px 22px rgba(0,0,0,0.65)"
          }}
        >
          {title}
        </h3>
      </div>

      <div style={{ padding: "14px 14px 16px", textAlign: "center" }}>
        <p style={{ margin: "0 0 8px", color: "rgba(255,255,255,0.70)", fontSize: 13 }}>
          Toca para ver más detalles
        </p>
        <Button text="Ver detalle" onClick={onVerDetalle} />
      </div>
    </div>
  );
}

export default MovieCard;
