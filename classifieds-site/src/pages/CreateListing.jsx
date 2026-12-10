import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function CreateListing() {
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('Электроника')
  const [city, setCity] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState(null) // Для файла
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    const { data: { user } } = await supabase.auth.getUser()
    let imageUrl = null

    // 1. Если выбрано фото — загружаем его в Storage
    if (image) {
      const fileExt = image.name.split('.').pop()
      const fileName = `${Math.random()}.${fileExt}`
      const filePath = `${user.id}/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('photos')
        .upload(filePath, image)

      if (uploadError) {
        alert('Ошибка загрузки фото: ' + uploadError.message)
        setLoading(false)
        return
      }

      // Получаем публичную ссылку на фото
      const { data: { publicUrl } } = supabase.storage
        .from('photos')
        .getPublicUrl(filePath)
      
      imageUrl = publicUrl
    }

    // 2. Записываем объявление в базу
    const { error } = await supabase.from('listings').insert([
      {
        title,
        price: Number(price),
        category,
        city,
        description,
        user_id: user?.id,
        image_url: imageUrl, // Сохраняем ссылку на фото das
      },
    ])

    if (error) {
      alert('Ошибка при создании: ' + error.message)
    } else {
      alert('Объявление успешно создано!')
      navigate('/')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-paper py-12 px-4">
      <div className="max-w-2xl mx-auto bg-paper-dark border-4 border-ink shadow-[8px_8px_0px_0px_rgba(43,43,43,1)] p-8">
        <h1 className="font-display text-4xl font-black uppercase tracking-widest text-center mb-8 border-b-4 border-double border-ink pb-4">
          Новое объявление
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6 font-body">
          <div>
            <label className="block font-display font-bold uppercase mb-1">Название</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-3 py-2 bg-paper border-2 border-ink focus:outline-none focus:border-accent-brick" required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-display font-bold uppercase mb-1">Цена (₽)</label>
              <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full px-3 py-2 bg-paper border-2 border-ink focus:outline-none focus:border-accent-brick" required />
            </div>
            <div>
              <label className="block font-display font-bold uppercase mb-1">Город</label>
              <input type="text" value={city} onChange={(e) => setCity(e.target.value)} className="w-full px-3 py-2 bg-paper border-2 border-ink focus:outline-none focus:border-accent-brick" required />
            </div>
          </div>

          <div>
            <label className="block font-display font-bold uppercase mb-1">Категория</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-3 py-2 bg-paper border-2 border-ink focus:outline-none focus:border-accent-brick">
              <option>Электроника</option>
              <option>Спорт</option>
              <option>Мебель</option>
              <option>Одежда</option>
              <option>Другое</option>
            </select>
          </div>

          <div>
            <label className="block font-display font-bold uppercase mb-1">Фотография</label>
            <input 
              type="file" 
              accept="image/*" 
              onChange={(e) => setImage(e.target.files[0])} 
              className="w-full px-3 py-2 bg-paper border-2 border-ink focus:outline-none focus:border-accent-brick"
            />
          </div>

          <div>
            <label className="block font-display font-bold uppercase mb-1">Описание</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="4" className="w-full px-3 py-2 bg-paper border-2 border-ink focus:outline-none focus:border-accent-brick" required />
          </div>

          <button type="submit" disabled={loading} className="w-full py-3 bg-ink text-paper font-display text-xl uppercase tracking-widest hover:bg-accent-brick transition-colors disabled:opacity-50 border-2 border-ink">
            {loading ? 'Публикация...' : 'Опубликовать'}
          </button>
        </form>
      </div>
    </div>
  )
}