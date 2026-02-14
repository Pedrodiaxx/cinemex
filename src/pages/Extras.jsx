import MovieCard from "../components/MovieCard";

function Extras({ cambiarVista }) {
  return (
    <main style={{ padding: "22px 16px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 26 }}>Extras ✨</h2>
          <p style={{ margin: "6px 0 0", color: "rgba(255,255,255,0.70)" }}>
            Dulcería, VIP, promos y coleccionables.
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
            title="Dulceria"
            image="https://hips.hearstapps.com/hmg-prod/images/comida-picoteo-cine-elle-gourmet-1668299382.jpg?resize=980:*"
            onVerDetalle={() => cambiarVista("detalle")}
          />

          <MovieCard
            title="VIP"
            image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7fkIunkCXca_XJ0w723V3SDR1-YAjyVt-FA&s"
            onVerDetalle={() => cambiarVista("detalle")}
          />

          <MovieCard
            title="Promociones"
            image="https://api.vizionacines.com/storage/settings/qppIsRoHJXAGgqNuHa7HT5bDlfmwIe04dzH4to65.jpg"
            onVerDetalle={() => cambiarVista("detalle")}
          />

          <MovieCard
            title="Coleccionables"
            image="https://cinepremiere.com.mx/wp-content/uploads/2018/08/cine-figuras-coleccionables-e1534530374729-1024x558.jpg"
            onVerDetalle={() => cambiarVista("detalle")}
          />
        </section>
      </div>
    </main>
  );
}

export default Extras;
