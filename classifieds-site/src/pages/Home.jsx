import { useState, useMemo, useEffect } from 'react'
import Header from '../components/Header'
import ListingCard from '../components/ListingCard'
import { mockListings } from '../data/mockListings'
import { supabase } from '../lib/supabase'

export default function Home() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Все')
  
  // В будущем здесь будут данные из базы. Пока используем мок-данные для отображения
  const [listings, setListings] = useState(mockListings)

  // Проверка подключения к Supabase (из вашего кода)
  useEffect(() => {
    async function checkSupabase() {
      console.log("Пытаюсь подключиться к Supabase...")
      const { data, error } = await supabase.from('listings').select('*')
      
      if (error) {
        console.error("❌ Ошибка подключения к базе:", error.message)
      } else {
        console.log("✅ Подключение к PostgreSQL успешно! Данные из таблицы listings:", data)
        // Если в базе есть данные, мы можем их использовать (раскомментируйте, когда добавите записи в БД)
        // if (data && data.length > 0) {
        //   setListings(data)
        // }
      }
    }
    checkSupabase()
  }, [])

  // Собираем категории на основе текущих объявлений
  const categories = ['Все', ...new Set(listings.map(l => l.category))]

  // Фильтрация объявлений по поиску и категории
  const filtered = useMemo(() => {
    return listings.filter(l => {
      const matchesQuery =
        l.title.toLowerCase().includes(query.toLowerCase()) ||
        l.description.toLowerCase().includes(query.toLowerCase())
      const matchesCategory = category === 'Все' || l.category === category
      return matchesQuery && matchesCategory
    })
  }, [query, category, listings])

  return (
    <div className="min-h-screen bg-paper">
      <Header />

      {/* Hero / поиск */}
      <section className="border-b-2 border-ink">
        <div className="max-w-6xl mx-auto px-4 py-12 text-center">
          <h1 className="font-display text-5xl md:text-6xl font-black uppercase tracking-tight text-ink mb-4">
            Покупайте и продавайте легко
          </h1>
          <p className="font-body text-lg text-ink-light italic mb-8 max-w-2xl mx-auto">
            Тысячи объявлений по всей России — разместите своё за пару минут
          </p>
          <div className="max-w-xl mx-auto flex gap-2 font-body">
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Что ищете?"
              className="flex-1 px-4 py-3 bg-paper border-2 border-ink text-ink focus:outline-none focus:border-accent-brick text-lg"
            />
            <button className="px-6 py-3 bg-ink text-paper font-display text-lg uppercase tracking-wider hover:bg-accent-brick transition-colors border-2 border-ink">
              Найти
            </button>
          </div>
        </div>
      </section>

      {/* Категории */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-4 py-1.5 rounded-none font-body text-sm uppercase tracking-widest border-2 transition-colors ${
                category === c
                  ? 'bg-ink text-paper border-ink'
                  : 'bg-transparent text-ink border-ink hover:bg-ink hover:text-paper'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Список объявлений */}
      <section className="max-w-6xl mx-auto px-4 pb-12">
        {filtered.length === 0 ? (
          <p className="text-center font-body text-ink-light italic py-12 text-lg">
            Ничего не найдено. Попробуйте изменить запрос.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(l => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}