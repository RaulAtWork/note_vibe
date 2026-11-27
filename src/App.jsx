import { Navigate, Route, Routes } from 'react-router'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './pages/home/HomePage.jsx'
import TeoriaPage from './pages/teoria/TeoriaPage.jsx'
import EjerciciosPage from './pages/ejercicios/EjerciciosPage.jsx'
import EjercicioPage from './pages/ejercicios/EjercicioPage.jsx'

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/teoria/:temaId?" element={<TeoriaPage />} />
          <Route path="/ejercicios" element={<EjerciciosPage />} />
          <Route path="/ejercicios/:ejercicioId/*" element={<EjercicioPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
