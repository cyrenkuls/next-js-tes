// MangaDex API Types
export interface MangaDexManga {
  id: string
  type: "manga"
  attributes: {
    title: Record<string, string>
    altTitles: Array<Record<string, string>>
    description: Record<string, string>
    isLocked: boolean
    links: Record<string, string>
    originalLanguage: string
    lastVolume: string | null
    lastChapter: string | null
    publicationDemographic: string | null
    status: "ongoing" | "completed" | "hiatus" | "cancelled"
    year: number | null
    contentRating: "safe" | "suggestive" | "erotica" | "pornographic"
    tags: Array<{
      id: string
      type: "tag"
      attributes: {
        name: Record<string, string>
        description: Record<string, string>
        group: string
        version: number
      }
    }>
    state: string
    chapterNumbersResetOnNewVolume: boolean
    createdAt: string
    updatedAt: string
    version: number
    availableTranslatedLanguages: string[]
    latestUploadedChapter: string | null
  }
  relationships: Array<{
    id: string
    type: string
    related?: string
    attributes?: any
  }>
}

export interface MangaDexChapter {
  id: string
  type: "chapter"
  attributes: {
    volume: string | null
    chapter: string | null
    title: string | null
    translatedLanguage: string
    externalUrl: string | null
    publishAt: string
    readableAt: string
    createdAt: string
    updatedAt: string
    pages: number
    version: number
  }
  relationships: Array<{
    id: string
    type: string
    attributes?: any
  }>
}

export interface MangaDexResponse<T> {
  result: "ok" | "error"
  response: string
  data: T[]
  limit: number
  offset: number
  total: number
}

// Our internal manga type
export interface Manga {
  id: string
  title: string
  description: string
  cover: string
  genres: string[]
  latestChapter: string
  rating?: number
  status: "ongoing" | "completed" | "hiatus" | "cancelled"
  year?: number
  contentRating: string
  totalChapters?: number
}
