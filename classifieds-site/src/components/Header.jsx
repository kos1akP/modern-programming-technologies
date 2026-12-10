import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="bg-paper border-b-4 border-double border-ink sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="font-display text-3xl font-black uppercase tracking-widest text-ink">
          Объявления
        </Link>
        <nav className="flex gap-6 font-body text-sm uppercase tracking-wider items-center">
          <Link to="/" className="hover:text-accent-brick transition-colors">Главная</Link>
          <Link to="/about" className="hover:text-accent-brick transition-colors">О проекте</Link>
          <Link
            to="/login"
            className="px-4 py-2 border-2 border-ink text-ink hover:bg-ink hover:text-paper transition-colors font-bold"
          >
            Войти
          </Link>
        </nav>
      </div>
    </header>
  )
}