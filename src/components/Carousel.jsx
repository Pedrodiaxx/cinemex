import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay } from "swiper/modules"
import { useNavigate } from "react-router-dom"

import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

import { MOVIES } from "../data/movies"

function Carousel() {
  const navigate = useNavigate()

  return (
    <div style={{ marginBottom: 40 }}>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000 }}
        spaceBetween={20}
        slidesPerView={1}
      >
        {MOVIES.slice(0, 5).map((movie) => (
          <SwiperSlide key={movie.id}>
            <div
              style={{
                position: "relative",
                height: "420px",
                borderRadius: "16px",
                overflow: "hidden"
              }}
            >
              <img
                src={movie.image}
                alt={movie.title}
                onError={(e) => {
                  e.currentTarget.onerror = null
                  e.currentTarget.src = "https://picsum.photos/1200/500?random=99"
                }}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block"
                }}
              />

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(90deg, rgba(0,0,0,0.85), rgba(0,0,0,0.1))",
                  display: "flex",
                  alignItems: "center",
                  padding: "40px"
                }}
              >
                <div>
                  <p style={{ color: "#ffc107", marginBottom: 6 }}>
                    DESTACADA DE LA SEMANA ⭐
                  </p>

                  <h2 style={{ fontSize: 36, marginBottom: 16 }}>
                    {movie.title}
                  </h2>

                  <button
                    onClick={() => navigate(`/pelicula/${movie.id}`)}
                    style={{
                      padding: "12px 18px",
                      borderRadius: 10,
                      border: "none",
                      background: "#ff003c",
                      color: "white",
                      cursor: "pointer",
                      fontWeight: "bold"
                    }}
                  >
                    Comprar boletos
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default Carousel