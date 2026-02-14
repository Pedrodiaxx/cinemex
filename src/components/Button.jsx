function Button({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "10px 16px",
        background: "linear-gradient(180deg, #ffd34a 0%, #ffc107 55%, #f0a500 100%)",
        color: "#1b1b1b",
        border: "1px solid rgba(255,255,255,0.18)",
        borderRadius: "12px",
        cursor: "pointer",
        marginTop: "10px",
        fontWeight: 800,
        letterSpacing: "0.2px",
        boxShadow: "0 10px 18px rgba(255,193,7,0.22)",
        transition: "transform 140ms ease, box-shadow 140ms ease, filter 140ms ease"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-1px)";
        e.currentTarget.style.filter = "brightness(1.02)";
        e.currentTarget.style.boxShadow = "0 14px 22px rgba(255,193,7,0.28)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0px)";
        e.currentTarget.style.filter = "brightness(1)";
        e.currentTarget.style.boxShadow = "0 10px 18px rgba(255,193,7,0.22)";
      }}
      onMouseDown={(e) => {
        e.currentTarget.style.transform = "translateY(1px)";
      }}
      onMouseUp={(e) => {
        e.currentTarget.style.transform = "translateY(-1px)";
      }}
    >
      {text}
    </button>
  );
}

export default Button;
