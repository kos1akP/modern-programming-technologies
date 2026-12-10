import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function Header() {
  const [user, setUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    // 1. Проверяем текущую сессию при загрузке
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      if (session?.user) checkAdmin(session.user.id)
    })

    // 2. Слушаем изменения (вход/выход)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) checkAdmin(session.user.id)
      else setIsAdmin(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  // Проверка, является ли пользователь админом
  const checkAdmin = async (userId) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('is_admin')
        .eq('id', userId)
        .maybeSingle() // Используем maybeSingle вместо single
      
      if (error) {
        console.error("Ошибка проверки админа:", error.message)
        return
      }
      if (data && data.is_admin) {
        setIsAdmin(true)
      }
    } catch (e) {
      console.error("Критическая ошибка проверки админа:", e)
    }
  }

  // Функция выхода из аккаунта
  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/')
  }

  return (
    <header className="bg-paper border-b-4 border-double border-ink sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="font-display text-3xl font-black uppercase tracking-widest text-ink">
          Объявления
        </Link>
        
        <nav className="flex gap-6 font-body text-sm uppercase tracking-wider items-center">
          <Link to="/" className="hover:text-accent-brick transition-colors">Главная</Link>
          <Link to="/about" className="hover:text-accent-brick transition-colors">О проекте</Link>
          
          {/* Если пользователь вошел в систему */}
          {user ? (
            <div className="flex items-center gap-4">
              
              {/* Ссылка на админ-панель (только для админов) */}
              {isAdmin && (
                <Link to="/admin" className="text-accent-brick font-bold hover:underline">
                  Админ-панель
                </Link>
              )}
              
              {/* Кнопка создания объявления */}
              <Link 
                to="/create" 
                className="px-3 py-1.5 bg-accent-brick text-paper font-bold hover:bg-ink transition-colors border-2 border-ink"
              >
                + Разместить
              </Link>
              
              {/* Плашка с email */}
              <div className="flex items-center gap-2 bg-paper-dark border border-ink px-3 py-1.5 text-ink">
                <span className="text-xs opacity-70">Вы вошли как:</span>
                <span className="font-bold text-sm normal-case">{user.email}</span>
              </div>
              
              {/* Кнопка выхода */}
              <button 
                onClick={handleLogout} 
                className="text-ink hover:text-accent-brick transition-colors font-bold"
              >
                Выйти
              </button>
            </div>
          ) : (
            /* Если пользователь не вошел */
            <Link 
              to="/login" 
              className="px-4 py-2 border-2 border-ink text-ink hover:bg-ink hover:text-paper transition-colors font-bold"
            >
              Войти
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}