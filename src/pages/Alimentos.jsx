import MovieCard from "../components/MovieCard";

function Alimentos({ cambiarVista }) {
  return (
    <main style={{ padding: "22px 16px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 26 }}>Alimentos 🍟</h2>
          <p style={{ margin: "6px 0 0", color: "rgba(255,255,255,0.70)" }}>
            Snacks clásicos para tu función.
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
            title="Palomitas"
            image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHnBBuRlEWp_a9tE9Ol5I3EgQGaMOjKfQX1A&s"
            onVerDetalle={() => cambiarVista("detalle")}
          />

          <MovieCard
            title="Nachos con queso"
            image="https://img.buzzfeed.com/buzzfeed-static/static/2018-07/26/11/asset/buzzfeed-prod-web-06/sub-buzz-7488-1532617785-2.png?downsize=900:*&output-format=auto&output-quality=auto"
            onVerDetalle={() => cambiarVista("detalle")}
          />

          <MovieCard
            title="Hot Dog"
            image="https://cuponassets.cuponatic-latam.com/backendMx/uploads/imagenes_descuentos/112483/218bf61b45d80144849fc7674c00e3a004ffcbcb.XL2.jpg"
            onVerDetalle={() => cambiarVista("detalle")}
          />

          <MovieCard
            title="Refresco"
            image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjIsawCOQDhhukw_nPR512Ws8FRuH6wV_FIg&s"
            onVerDetalle={() => cambiarVista("detalle")}
          />

          <MovieCard
            title="Combo Familiar"
            image="https://www.cineprox.com/assets/images/procinal/alimentos/confiteria/productos/combo-deluxe.jpg"
            onVerDetalle={() => cambiarVista("detalle")}
          />
        </section>
      </div>
    </main>
  );
}

export default Alimentos;
