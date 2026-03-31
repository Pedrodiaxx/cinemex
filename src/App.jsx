import Header from "./components/Header"
import Footer from "./components/Footer"
import AppRoutes from "./routes/AppRoutes"

function App() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <Header />

      <div className="container">
        <AppRoutes />
      </div>

      <Footer />
    </div>
  )
}

export default App