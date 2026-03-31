import { Routes, Route } from "react-router-dom"

import Home from "../pages/Home"
import Cartelera from "../pages/Cartelera"
import Alimentos from "../pages/Alimentos"
import Extras from "../pages/Extras"
import Detalle from "../pages/Detalle"
import DetalleAlimento from "../pages/DetalleAlimento"
import DetalleExtra from "../pages/DetalleExtra"
import Promocione from "../pages/Promocione"

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cartelera" element={<Cartelera />} />
      <Route path="/alimentos" element={<Alimentos />} />
      <Route path="/extras" element={<Extras />} />
      <Route path="/pelicula/:id" element={<Detalle />} />
      <Route path="/alimento/:id" element={<DetalleAlimento />} />
      <Route path="/extra/:id" element={<DetalleExtra />} />
      <Route path="/promociones" element={<Promocione />} />
    </Routes>
  )
}

export default AppRoutes