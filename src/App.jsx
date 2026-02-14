import { useState } from "react"

import Header from "./components/Header"

import Home from "./pages/Home"
import Cartelera from "./pages/Cartelera"
import Alimentos from "./pages/Alimentos"
import Extras from "./pages/Extras"
import Detalle from "./pages/Detalle"

function App() {
  const [vistaActual, setVistaActual] = useState("home")

  return (
    <div style={{ minHeight: "100vh" }}>
      <Header cambiarVista={setVistaActual} />

      <div className="container">
        {vistaActual === "home" && (
          <div className="view">
            <Home cambiarVista={setVistaActual} />
          </div>
        )}

        {vistaActual === "cartelera" && (
          <div className="view">
            <Cartelera cambiarVista={setVistaActual} />
          </div>
        )}

        {vistaActual === "alimentos" && (
          <div className="view">
            <Alimentos cambiarVista={setVistaActual} />
          </div>
        )}

        {vistaActual === "extras" && (
          <div className="view">
            <Extras cambiarVista={setVistaActual} />
          </div>
        )}

        {vistaActual === "detalle" && (
          <div className="view">
            <Detalle />
          </div>
        )}
      </div>
    </div>
  )
}

export default App
