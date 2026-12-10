import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [isSignUp, setIsSignUp] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const navigate = useNavigate()

    const handleAuth = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErrorMsg('')

    let error
    if (isSignUp) {
      const { error: signUpError } = await supabase.auth.signUp({ email, password })
      error = signUpError
    } else {
      const { data: authData, error: signInError } = await supabase.auth.signInWithPassword({ email, password })
      error = signInError

      // Если вход прошел успешно, проверяем бан
      if (authData?.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('is_banned')
          .eq('id', authData.user.id)
          .single()

        if (profile?.is_banned) {
          await supabase.auth.signOut() // Сразу выходим
          setErrorMsg('Ваш аккаунт заблокирован администратором.')
          setLoading(false)
          return
        }
      }
    }

    if (error) {
      setErrorMsg(error.message)
    } else {
      navigate('/')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-paper">
      <div className="w-full max-w-md p-8 bg-paper-dark border-4 border-ink shadow-[8px_8px_0px_0px_rgba(43,43,43,1)]">
        <div className="text-center mb-8 border-b-4 border-double border-ink pb-4">
          <h1 className="font-display text-4xl font-bold uppercase tracking-widest text-ink">
            {isSignUp ? 'Регистрация' : 'Вход'}
          </h1>
          <p className="font-body text-sm text-ink-light italic mt-2">
            {isSignUp ? 'Присоединяйтесь к нашей газете объявлений' : 'Введите свои данные для доступа'}
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-2 bg-red-100 border border-red-400 text-red-700 text-sm font-body">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-5">
          <div>
            <label className="block font-display text-sm font-bold uppercase tracking-wider text-ink mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 bg-paper border-2 border-ink text-ink font-body focus:outline-none focus:border-accent-brick"
              required
            />
          </div>
          <div>
            <label className="block font-display text-sm font-bold uppercase tracking-wider text-ink mb-1">Пароль</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 bg-paper border-2 border-ink text-ink font-body focus:outline-none focus:border-accent-brick"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-ink text-paper font-display text-xl uppercase tracking-widest hover:bg-accent-brick transition-colors disabled:opacity-50 border-2 border-ink"
          >
            {loading ? 'Загрузка...' : (isSignUp ? 'Зарегистрироваться' : 'Войти')}
          </button>
        </form>

        <div className="mt-6 text-center border-t-2 border-dotted border-ink pt-4">
          <p className="font-body text-sm text-ink-light">
            {isSignUp ? 'Уже есть аккаунт?' : 'Нет аккаунта?'}{' '}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-accent-brick font-bold underline hover:text-ink transition-colors"
            >
              {isSignUp ? 'Войти' : 'Создать'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}