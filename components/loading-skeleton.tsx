export function MangaCardSkeleton() {
  return (
    <div className="bg-card/50 backdrop-blur border-border/50 rounded-lg overflow-hidden animate-pulse">
      <div className="aspect-[3/4] bg-muted/50" />
      <div className="p-4 space-y-2">
        <div className="h-4 bg-muted/50 rounded w-3/4" />
        <div className="flex gap-1">
          <div className="h-5 bg-muted/50 rounded w-12" />
          <div className="h-5 bg-muted/50 rounded w-16" />
        </div>
      </div>
    </div>
  )
}

export function MangaGridSkeleton({ count = 12 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <MangaCardSkeleton key={i} />
      ))}
    </div>
  )
}

export function MangaDetailSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="grid lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-1">
          <div className="aspect-[3/4] bg-muted/50 rounded-lg" />
          <div className="flex gap-2 mt-4">
            <div className="flex-1 h-10 bg-muted/50 rounded" />
            <div className="h-10 w-10 bg-muted/50 rounded" />
            <div className="h-10 w-10 bg-muted/50 rounded" />
          </div>
        </div>
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="h-8 bg-muted/50 rounded w-3/4 mb-4" />
            <div className="flex gap-2">
              <div className="h-6 bg-muted/50 rounded w-20" />
              <div className="h-6 bg-muted/50 rounded w-16" />
            </div>
          </div>
          <div>
            <div className="h-6 bg-muted/50 rounded w-24 mb-3" />
            <div className="flex gap-2">
              <div className="h-6 bg-muted/50 rounded w-16" />
              <div className="h-6 bg-muted/50 rounded w-20" />
              <div className="h-6 bg-muted/50 rounded w-18" />
            </div>
          </div>
          <div>
            <div className="h-6 bg-muted/50 rounded w-20 mb-3" />
            <div className="h-32 bg-muted/50 rounded" />
          </div>
        </div>
      </div>
    </div>
  )
}
