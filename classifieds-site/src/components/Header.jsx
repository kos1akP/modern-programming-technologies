import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-blue-600">
          Объявления
        </Link>
        <nav className="flex gap-4 text-sm items-center">
          <Link to="/" className="hover:text-blue-600 transition">
            Главная
          </Link>
          <Link to="/about" className="hover:text-blue-600 transition">
            О проекте
          </Link>
          <Link
            to="/login"
            className="px-3 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Войти
          </Link>
        </nav>
      </div>
    </header>
  )
}