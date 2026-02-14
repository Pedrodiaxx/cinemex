import MovieCard from "../components/MovieCard";

function Cartelera({ cambiarVista }) {
  return (
    <main style={{ padding: "22px 16px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 26 }}>Cartelera 🎬</h2>
          <p style={{ margin: "6px 0 0", color: "rgba(255,255,255,0.70)" }}>
            Disponible en salas (demo).
          </p>
        </div>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "18px"
          }}
        >
          <MovieCard
            title="Spiderman"
            image="https://m.media-amazon.com/images/M/MV5BMzI0NmVkMjEtYmY4MS00ZDMxLTlkZmEtMzU4MDQxYTMzMjU2XkEyXkFqcGdeQXVyMzQ0MzA0NTM@._V1_.jpg"
            onVerDetalle={() => cambiarVista("detalle")}
          />

          <MovieCard
            title="Super mario"
            image="https://is1-ssl.mzstatic.com/image/thumb/Video116/v4/00/85/e9/0085e98d-f225-9f17-2747-dd38b8528cce/contsched.juxskfpb.lsr/1200x675.jpg"
            onVerDetalle={() => cambiarVista("detalle")}
          />
        </section>
      </div>
    </main>
  );
}

export default Cartelera;
