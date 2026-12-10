export default function ListingCard({ listing }) {
  return (
    <article className="bg-paper-dark border-2 border-ink p-4 flex flex-col gap-2 hover:shadow-[4px_4px_0px_0px_rgba(43,43,43,1)] transition-shadow">
      <h3 className="font-display text-2xl font-bold leading-tight text-ink line-clamp-2">
        {listing.title}
      </h3>
      <p className="font-display text-xl font-bold text-accent-brick">
        {listing.price.toLocaleString('ru-RU')} ₽
      </p>
      <p className="font-body text-xs text-ink-light uppercase tracking-wider">
        {listing.category} · {listing.city}
      </p>
      <div className="w-full h-px bg-ink my-2 opacity-30"></div>
      <p className="font-body text-sm text-ink leading-relaxed line-clamp-3">
        {listing.description}
      </p>
    </article>
  )
}