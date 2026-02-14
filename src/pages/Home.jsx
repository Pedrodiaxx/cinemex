import MovieCard from "../components/MovieCard";

function Home({ cambiarVista }) {
  return (
    <main style={{ padding: "22px 16px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 26 }}>Estrenos para hoy 🍿</h2>
          <p style={{ margin: "6px 0 0", color: "rgba(255,255,255,0.70)" }}>
            Elige una película y mira el detalle.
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
            title="SHEREK"
            image="https://pymstatic.com/25893/conversions/peliculas-ver-en-familia-wide_webp.webp"
            onVerDetalle={() => cambiarVista("detalle")}
          />

          <MovieCard
            title="Desaparecido"
            image="https://i.ytimg.com/vi/gOt96fYWlqg/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDH36T4abSEF7xk75FVumb83-HvTQ"
            onVerDetalle={() => cambiarVista("detalle")}
          />

          <MovieCard
            title="OSOS"
            image="https://lumiere-a.akamaihd.net/v1/images/image_eec56fad.jpeg?region=0%2C0%2C540%2C810&width=320"
            onVerDetalle={() => cambiarVista("detalle")}
          />
        </section>
      </div>
    </main>
  );
}

export default Home;
