import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function Header() {
  const [user, setUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      if (session?.user) checkUserStatus(session.user.id)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) checkUserStatus(session.user.id)
      else setIsAdmin(false)
    })

    return () => subscription.unsubscribe()
  }, [navigate])

  const checkUserStatus = async (userId) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('is_admin, is_banned')
        .eq('id', userId)
        .maybeSingle()
      
      if (error) return

      if (data?.is_banned) {
        alert('Ваш аккаунт заблокирован администратором.')
        await supabase.auth.signOut()
        navigate('/login')
        return
      }

      if (data?.is_admin) setIsAdmin(true)
    } catch (err) {
      console.error(err)
    }
  }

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
          <Link to="/about" className="hover:text-accent-brick transition-colors">О проекте</Link>
          
          {/* ВОТ ЗДЕСЬ РАБОТАЕТ УСЛОВИЕ: */}
          {user ? (
            /* --- ЕСЛИ ПОЛЬЗОВАТЕЛЬ ВОШЕЛ --- */
            <div className="flex items-center gap-4">
              {isAdmin && (
                <Link to="/admin" className="text-accent-brick font-bold hover:underline">
                  Админ-панель
                </Link>
              )}
              
              {/* Кнопка Разместить видна ТОЛЬКО здесь */}
              <Link 
                to="/create" 
                className="px-3 py-1.5 bg-accent-brick text-paper font-bold hover:bg-ink transition-colors border-2 border-ink"
              >
                + Разместить
              </Link>
              
              <div className="flex items-center gap-2 bg-paper-dark border border-ink px-3 py-1.5 text-ink">
                <span className="text-xs opacity-70">Вы вошли как:</span>
                <span className="font-bold text-sm normal-case">{user.email}</span>
              </div>
              
              <button 
                onClick={handleLogout} 
                className="text-ink hover:text-accent-brick transition-colors font-bold"
              >
                Выйти
              </button>
            </div>
          ) : (
            /* --- ЕСЛИ ПОЛЬЗОВАТЕЛЬ НЕ ВОШЕЛ --- */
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