import { useState, useMemo } from 'react'
import Header from '../components/Header'
import ListingCard from '../components/ListingCard'
import { mockListings } from '../data/mockListings'
import { useEffect } from 'react'
import { supabase } from '../lib/supabase'
// dasasd
export default function Home() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Все')
  useEffect(() => {
  async function checkSupabase() {
    console.log("Пытаюсь подключиться к Supabase...")
    const { data, error } = await supabase.from('listings').select('*')
    
    if (error) {
      console.error("❌ Ошибка подключения к базе:", error.message)
    } else {
      console.log("✅ Подключение к PostgreSQL успешно! Данные из таблицы listings:", data)
    }
  }
  checkSupabase()
}, [])

  const categories = ['Все', ...new Set(mockListings.map(l => l.category))]

  const filtered = useMemo(() => {
    return mockListings.filter(l => {
      const matchesQuery =
        l.title.toLowerCase().includes(query.toLowerCase()) ||
        l.description.toLowerCase().includes(query.toLowerCase())
      const matchesCategory = category === 'Все' || l.category === category
      return matchesQuery && matchesCategory
    })
  }, [query, category])

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <section className="bg-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Покупайте и продавайте легко
          </h1>
          <p className="opacity-90 mb-6">
            Тысячи объявлений по всей России — разместите своё за пару минут
          </p>
          <div className="max-w-xl mx-auto flex gap-2">
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Что ищете?"
              className="flex-1 px-4 py-2.5 rounded-lg text-gray-900 outline-none"
            />
            <button className="px-5 py-2.5 rounded-lg bg-white text-blue-600 font-semibold hover:bg-gray-100">
              Найти
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-wrap gap-2">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-full text-sm border transition ${
                category === c
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-blue-400'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-12">
        {filtered.length === 0 ? (
          <p className="text-center text-gray-500 py-12">
            Ничего не найдено. Попробуйте изменить запрос.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(l => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}