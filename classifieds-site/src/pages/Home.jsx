import { useState, useMemo, useEffect } from 'react'
import Header from '../components/Header'
import ListingCard from '../components/ListingCard'
import { supabase } from '../lib/supabase'

export default function Home() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Все')
  const [listings, setListings] = useState([]) // Здесь будут данные из базы
  const [loading, setLoading] = useState(true)

  // Загружаем данные из базы при монтировании компонента
  useEffect(() => {
    async function fetchListings() {
      setLoading(true)
      // Запрашиваем все объявления, сортируя по дате создания (новые сверху)
      const { data, error } = await supabase
        .from('listings')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error("Ошибка при загрузке объявлений:", error.message)
      } else {
        setListings(data || [])
      }
      setLoading(false)
    }
    fetchListings()
  }, [])

  // Собираем категории на основе загруженных объявлений
  const categories = ['Все', ...new Set(listings.map(l => l.category))]

  // Фильтрация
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
      <section className="max-w-6xl mx-auto px-4 pb-12 min-h-[300px]">
        {loading ? (
          <p className="text-center font-body text-ink-light italic py-12 text-lg">
            Загрузка объявлений...
          </p>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12">
            <p className="font-body text-ink-light italic text-lg mb-4">
              Объявлений пока нет.
            </p>
          </div>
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