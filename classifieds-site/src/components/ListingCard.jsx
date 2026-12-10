export default function ListingCard({ listing, isAdmin, onDelete }) {
  
  const handleDelete = () => {
    if (window.confirm(`Удалить объявление "${listing.title}"?`)) {
      onDelete(listing.id);
    }
  };

  return (
    <article className="relative bg-paper-dark border-2 border-ink flex flex-col hover:shadow-[4px_4px_0px_0px_rgba(43,43,43,1)] transition-shadow overflow-hidden">
      
      {/* Кнопка удаления (только для админа) */}
      {isAdmin && (
        <button 
          onClick={handleDelete}
          className="absolute top-2 right-2 bg-red-700 text-white font-bold px-3 py-1 text-xs uppercase tracking-wider border-2 border-ink hover:bg-ink transition-colors z-10 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
        >
          Удалить
        </button>
      )}

      {/* Блок с фото */}
      <div className="h-48 bg-gray-300 border-b-2 border-ink w-full overflow-hidden flex items-center justify-center relative">
        {listing.image_url ? (
          <img src={listing.image_url} alt={listing.title} className="w-full h-full object-cover" />
        ) : (
          <span className="font-body text-ink-light text-sm">Нет фото</span>
        )}
      </div>

      {/* Контент карточки */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="font-display text-2xl font-bold leading-tight text-ink line-clamp-2">
          {listing.title}
        </h3>
        <p className="font-display text-xl font-bold text-accent-brick">
          {listing.price.toLocaleString('ru-RU')} ₽
        </p>
        
        <div className="flex justify-between items-center text-xs text-ink-light uppercase tracking-wider font-body">
          <span>{listing.category} · {listing.city}</span>
        </div>

        {/* Вывод автора */}
        {listing.profiles?.email && (
          <p className="font-body text-xs text-ink-light mt-1 border-t border-ink/20 pt-2">
            Автор: <span className="font-bold">{listing.profiles.email.split('@')[0]}</span>
          </p>
        )}

        <div className="w-full h-px bg-ink my-2 opacity-30"></div>
        <p className="font-body text-sm text-ink leading-relaxed line-clamp-3">
          {listing.description}
        </p>
      </div>
    </article>
  )
}