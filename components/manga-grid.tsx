import { MangaCard } from "./manga-card"

interface Manga {
  id: string
  title: string
  cover: string
  genres: string[]
  latestChapter: string
  rating?: number
  status: "ongoing" | "completed" | "hiatus"
}

interface MangaGridProps {
  manga: Manga[]
  title?: string
}

export function MangaGrid({ manga, title }: MangaGridProps) {
  return (
    <section className="py-8">
      {title && (
        <h2 className="text-2xl md:text-3xl font-bold mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          {title}
        </h2>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
        {manga.map((item) => (
          <MangaCard
            key={item.id}
            id={item.id}
            title={item.title}
            cover={item.cover}
            genres={item.genres}
            latestChapter={item.latestChapter}
            rating={item.rating}
            status={item.status}
          />
        ))}
      </div>
    </section>
  )
}
