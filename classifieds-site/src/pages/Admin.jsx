import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function Admin() {
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({ users: 0, listings: 0 })
  const [chartData, setChartData] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    async function checkAdminAndFetchData() {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        navigate('/login')
        return
      }

      const { data: profile, error } = await supabase
        .from('profiles')
        .select('is_admin')
        .eq('id', user.id)
        .single()

      if (error || !profile?.is_admin) {
        alert('У вас нет прав для доступа к этой странице.')
        navigate('/')
        return
      }

      const { count: usersCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true })
      const { count: listingsCount, data: listingsData } = await supabase.from('listings').select('*', { count: 'exact' })
      
      setStats({ users: usersCount || 0, listings: listingsCount || 0 })

      if (listingsData) {
        const categoriesCount = listingsData.reduce((acc, item) => {
          acc[item.category] = (acc[item.category] || 0) + 1
          return acc
        }, {})
        const chartArray = Object.keys(categoriesCount).map(key => ({
          name: key, count: categoriesCount[key]
        }))
        // Сортируем по убыванию для красоты
        chartArray.sort((a, b) => b.count - a.count)
        setChartData(chartArray)
      }
      setLoading(false)
    }
    checkAdminAndFetchData()
  }, [navigate])

  if (loading) {
    return (
      <div className="min-h-screen bg-paper flex items-center justify-center">
        <p className="font-display text-2xl text-ink">Проверка прав доступа...</p>
      </div>
    )
  }

  // Находим максимальное значение для графика (чтобы полоски были пропорциональны)
  const maxCount = Math.max(...chartData.map(d => d.count), 1)

  return (
    <div className="min-h-screen bg-paper py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-end border-b-4 border-double border-ink pb-4 mb-8">
          <h1 className="font-display text-4xl font-black uppercase tracking-widest text-ink">Админ-панель</h1>
          <button onClick={() => navigate('/')} className="font-body text-ink-light hover:text-ink underline">Вернуться на сайт</button>
        </div>

        {/* Цифры */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-paper-dark border-2 border-ink p-6 text-center shadow-[4px_4px_0px_0px_rgba(43,43,43,1)]">
            <h3 className="font-body text-sm uppercase text-ink-light mb-2">Всего пользователей</h3>
            <p className="font-display text-5xl font-bold text-accent-brick">{stats.users}</p>
          </div>
          <div className="bg-paper-dark border-2 border-ink p-6 text-center shadow-[4px_4px_0px_0px_rgba(43,43,43,1)]">
            <h3 className="font-body text-sm uppercase text-ink-light mb-2">Всего объявлений</h3>
            <p className="font-display text-5xl font-bold text-accent-brick">{stats.listings}</p>
          </div>
        </div>

        {/* CSS-График */}
        <div className="bg-paper-dark border-2 border-ink p-6 shadow-[4px_4px_0px_0px_rgba(43,43,43,1)]">
          <h2 className="font-display text-2xl font-bold mb-6">Популярность категорий</h2>
          <div className="space-y-4">
            {chartData.length === 0 ? (
              <p className="font-body text-ink-light italic">Нет данных для графика.</p>
            ) : (
              chartData.map(item => (
                <div key={item.name} className="font-body">
                  <div className="flex justify-between mb-1 text-sm">
                    <span>{item.name}</span>
                    <span className="font-bold">{item.count}</span>
                  </div>
                  <div className="w-full bg-ink/10 h-4 border border-ink">
                    <div 
                      className="bg-accent-brick h-full" 
                      style={{ width: `${(item.count / maxCount) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}