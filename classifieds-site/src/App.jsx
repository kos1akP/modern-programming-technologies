import { HashRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import CreateListing from './pages/CreateListing'
import Admin from './pages/Admin'
import About from './pages/About' // <-- Добавить импорт

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create" element={<CreateListing />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/about" element={<About />} /> {/* <-- Добавить маршрут */}
      </Routes>
    </HashRouter>
  )
}