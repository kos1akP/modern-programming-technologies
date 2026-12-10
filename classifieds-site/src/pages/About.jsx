import { Link } from 'react-router-dom'
import Header from '../components/Header'

export default function About() {
  return (
    <div className="min-h-screen bg-paper">
      <Header />

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Заголовок */}
        <div className="text-center border-b-4 border-double border-ink pb-6 mb-10">
          <h1 className="font-display text-5xl md:text-6xl font-black uppercase tracking-widest text-ink mb-4">
            О проекте
          </h1>
          <p className="font-body text-xl italic text-ink-light">
            История создания газеты объявлений
          </p>
        </div>

        {/* Основной текст в стиле газетных колонок */}
        <div className="space-y-8 font-body text-ink leading-relaxed text-lg">
          
          {/* Блок 1: Название и назначение */}
          <section>
            <h2 className="font-display text-3xl font-bold border-b-2 border-ink pb-2 mb-3">
              Название и назначение
            </h2>
            <p>
              <strong>«Объявления»</strong> — это современная веб-платформа для размещения и поиска объявлений. 
              Назначение приложения — предоставить пользователям удобный и безопасный сервис для покупки, 
              продажи и обмена товарами. Сайт выполнен в уникальном стиле «бумажной газеты», что делает 
              процесс просмотра объявлений ностальгическим и приятным.
            </p>
          </section>

          {/* Блок 2: Технологии */}
          <section>
            <h2 className="font-display text-3xl font-bold border-b-2 border-ink pb-2 mb-3">
              Используемые технологии
            </h2>
            <ul className="list-disc list-inside space-y-1 marker:text-accent-brick">
              <li><strong>Frontend:</strong> React (библиотека для создания интерфейсов), Vite (сборщик), Tailwind CSS (стилизация).</li>
              <li><strong>Backend и База данных:</strong> Supabase (облачная платформа на базе PostgreSQL).</li>
              <li><strong>Аутентификация:</strong> Supabase Auth (система регистрации и входа).</li>
              <li><strong>Хостинг:</strong> GitHub Pages и GitHub Actions (автоматический деплой).</li>
            </ul>
          </section>

          {/* Блок 3: Этапы разработки */}
          <section>
            <h2 className="font-display text-3xl font-bold border-b-2 border-ink pb-2 mb-3">
              Этапы разработки
            </h2>
            <ol className="list-decimal list-inside space-y-2 marker:text-accent-brick marker:font-bold">
              <li>Формирование идеи и требований (выбор тематики объявлений и стилистики газеты).</li>
              <li>Проектирование приложения (создание структуры базы данных PostgreSQL).</li>
              <li>Разработка основной функциональности (верстка, подключение базы данных, вывод объявлений).</li>
              <li>Добавление дополнительных возможностей (загрузка фото, система ролей администратора, бан пользователей).</li>
              <li>Тестирование (проверка прав доступа, исправление ошибок сборки).</li>
              <li>Развертывание приложения (настройка CI/CD через GitHub Actions).</li>
            </ol>
          </section>

          {/* Блок 4: Разработчики */}
          <section>
            <h2 className="font-display text-3xl font-bold border-b-2 border-ink pb-2 mb-3">
              Информация о разработчиках
            </h2>
            <p>
              Проект выполнен в рамках дисциплины «Современные технологии программирования».
            </p>
            <p className="mt-2">
              <strong>Студент:</strong> [Ваше ФИО] <br />
              <strong>Группа:</strong> [Номер вашей группы]
            </p>
          </section>
        </div>

        {/* Кнопка возврата */}
        <div className="mt-16 text-center border-t-2 border-dotted border-ink pt-8">
          <Link 
            to="/" 
            className="inline-block px-8 py-3 bg-ink text-paper font-display text-lg uppercase tracking-wider hover:bg-accent-brick transition-colors border-2 border-ink"
          >
            Вернуться к объявлениям
          </Link>
        </div>
      </div>
    </div>
  )
}