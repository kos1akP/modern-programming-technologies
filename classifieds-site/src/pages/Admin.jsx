import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function Admin() {
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('stats') // 'stats' или 'users'
  const navigate = useNavigate()

  // Данные для статистики
  const [stats, setStats] = useState({ users: 0, listings: 0 })
  const [chartData, setChartData] = useState([])

  // Данные для пользователей
  const [users, setUsers] = useState([])
  const [searchQuery, setSearchQuery] = useState('')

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

      await fetchAllData()
      setLoading(false)
    }
    checkAdminAndFetchData()
  }, [navigate])

  const fetchAllData = async () => {
    // 1. Статистика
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
      })).sort((a, b) => b.count - a.count)
      setChartData(chartArray)
    }

    // 2. Пользователи
    const { data: usersData } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })
    if (usersData) setUsers(usersData)
  }

  const handleBan = async (id, currentStatus) => {
    const { error } = await supabase
      .from('profiles')
      .update({ is_banned: !currentStatus })
      .eq('id', id)
    
    if (error) alert('Ошибка при бане: ' + error.message)
    else fetchAllData()
  }

  const handleDeleteUser = async (id, email) => {
    if (window.confirm(`Вы уверены, что хотите удалить профиль ${email}?`)) {
      const { error } = await supabase.from('profiles').delete().eq('id', id)
      if (error) alert('Ошибка при удалении: ' + error.message)
      else fetchAllData()
    }
  }

  // Фильтрация пользователей по поиску
  const filteredUsers = users.filter(u => 
    u.email?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-paper flex items-center justify-center">
        <p className="font-display text-2xl text-ink">Проверка прав доступа...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-paper py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-end border-b-4 border-double border-ink pb-4 mb-8">
          <h1 className="font-display text-4xl font-black uppercase tracking-widest text-ink">Админ-панель</h1>
          <button onClick={() => navigate('/')} className="font-body text-ink-light hover:text-ink underline">Вернуться на сайт</button>
        </div>

        {/* Вкладки */}
        <div className="flex gap-4 mb-8">
          <button 
            onClick={() => setActiveTab('stats')}
            className={`px-6 py-2 font-display font-bold uppercase tracking-wider border-2 border-ink transition-colors ${activeTab === 'stats' ? 'bg-ink text-paper' : 'bg-transparent text-ink hover:bg-ink/10'}`}
          >
            Статистика
          </button>
          <button 
            onClick={() => setActiveTab('users')}
            className={`px-6 py-2 font-display font-bold uppercase tracking-wider border-2 border-ink transition-colors ${activeTab === 'users' ? 'bg-ink text-paper' : 'bg-transparent text-ink hover:bg-ink/10'}`}
          >
            Пользователи ({users.length})
          </button>
        </div>

        {/* --- ВКЛАДКА СТАТИСТИКИ --- */}
        {activeTab === 'stats' && (
          <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-paper-dark border-2 border-ink p-6 text-center shadow-[4px_4px_0px_0px_rgba(43,43,43,1)]">
                <h3 className="font-body text-sm uppercase text-ink-light mb-2">Всего пользователей</h3>
                <p className="font-display text-5xl font-bold text-accent-brick">{stats.users}</p>
              </div>
              <div className="bg-paper-dark border-2 border-ink p-6 text-center shadow-[4px_4px_0px_0px_rgba(43,43,43,1)]">
                <h3 className="font-body text-sm uppercase text-ink-light mb-2">Всего объявлений</h3>
                <p className="font-display text-5xl font-bold text-accent-brick">{stats.listings}</p>
              </div>
            </div>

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
                        <div className="bg-accent-brick h-full" style={{ width: `${(item.count / Math.max(...chartData.map(d => d.count), 1)) * 100}%` }}></div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* --- ВКЛАДКА ПОЛЬЗОВАТЕЛЕЙ --- */}
        {activeTab === 'users' && (
          <div className="bg-paper-dark border-2 border-ink p-6 shadow-[4px_4px_0px_0px_rgba(43,43,43,1)] animate-fade-in">
            <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <h2 className="font-display text-2xl font-bold">Управление пользователями</h2>
              <input 
                type="text" 
                placeholder="Поиск по email..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="px-3 py-2 bg-paper border-2 border-ink focus:outline-none focus:border-accent-brick font-body w-full md:w-64"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-body text-sm">
                <thead>
                  <tr className="border-b-2 border-ink">
                    <th className="py-3 px-2">Email</th>
                    <th className="py-3 px-2">Дата рег.</th>
                    <th className="py-3 px-2">Статус</th>
                    <th className="py-3 px-2 text-right">Действия</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="border-b border-ink-light/30 hover:bg-ink/5">
                      <td className="py-3 px-2">{u.email}</td>
                      <td className="py-3 px-2 text-ink-light">
                        {u.created_at ? new Date(u.created_at).toLocaleDateString('ru-RU') : '—'}
                      </td>
                      <td className="py-3 px-2">
                        {u.is_banned ? (
                          <span className="text-red-600 font-bold">Забанен</span>
                        ) : (
                          <span className="text-green-700">Активен</span>
                        )}
                      </td>
                      <td className="py-3 px-2 text-right flex justify-end gap-3">
                        <button 
                          onClick={() => handleBan(u.id, u.is_banned)}
                          className={`font-bold hover:underline ${u.is_banned ? 'text-green-700' : 'text-amber-600'}`}
                        >
                          {u.is_banned ? 'Разбанить' : 'Забанить'}
                        </button>
                        <button 
                          onClick={() => handleDeleteUser(u.id, u.email)}
                          className="text-accent-brick font-bold hover:underline"
                        >
                          Удалить
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredUsers.length === 0 && (
                <p className="text-center py-6 text-ink-light italic">Пользователи не найдены.</p>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}