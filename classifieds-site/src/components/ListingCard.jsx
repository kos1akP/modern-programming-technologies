export default function ListingCard({ listing }) {
  return (
    <article className="bg-white rounded-xl shadow hover:shadow-md transition overflow-hidden flex flex-col">
      <div className="h-40 bg-gray-200 flex items-center justify-center text-gray-400 text-sm">
        Фото
      </div>
      <div className="p-4 flex flex-col gap-1 flex-1">
        <h3 className="font-semibold text-gray-900 line-clamp-1">
          {listing.title}
        </h3>
        <p className="text-lg font-bold text-blue-600">
          {listing.price.toLocaleString('ru-RU')} ₽
        </p>
        <p className="text-xs text-gray-500">
          {listing.category} · {listing.city}
        </p>
        <p className="text-sm text-gray-600 line-clamp-2 mt-1">
          {listing.description}
        </p>
      </div>
    </article>
  )
}//