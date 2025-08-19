import type { Manga, MangaDexResponse } from "@/lib/types/manga"

const MANGADX_BASE_URL = "https://api.mangadx.org"
const MANGADX_COVERS_URL = "https://uploads.mangadx.org/covers"

// Helper function to get the best title in preferred language
function getBestTitle(titles: Record<string, string>, preferredLang = "en"): string {
  return titles[preferredLang] || titles["en"] || Object.values(titles)[0] || "Unknown Title"
}

// Helper function to get the best description
function getBestDescription(descriptions: Record<string, string>, preferredLang = "en"): string {
  return descriptions[preferredLang] || descriptions["en"] || Object.values(descriptions)[0] || ""
}

// Get cover art URL for a manga
async function getCoverArt(mangaId: string, coverId?: string): Promise<string> {
  if (!coverId) return "/manga-cover.png"

  try {
    const response = await fetch(`${MANGADX_BASE_URL}/cover/${coverId}`)
    const data = await response.json()

    if (data.result === "ok" && data.data?.attributes?.fileName) {
      return `${MANGADX_COVERS_URL}/${mangaId}/${data.data.attributes.fileName}.512.jpg`
    }
  } catch (error) {
    console.error("Error fetching cover art:", error)
  }

  return "/manga-cover.png"
}

// Search for manga
export async function searchManga(query: string, limit = 20, offset = 0): Promise<{ manga: Manga[]; total: number }> {
  try {
    const params = new URLSearchParams({
      title: query,
      limit: limit.toString(),
      offset: offset.toString(),
      "includes[]": "cover_art",
      "order[relevance]": "desc",
      "contentRating[]": "safe",
      "contentRating[]": "suggestive",
    })

    const response = await fetch(`${MANGADX_BASE_URL}/manga?${params}`)
    const data: MangaDexResponse<any> = await response.json()

    if (data.result !== "ok") {
      throw new Error("Failed to fetch manga")
    }

    const mangaList: Manga[] = await Promise.all(
      data.data.map(async (item: any) => {
        const coverRelation = item.relationships?.find((rel: any) => rel.type === "cover_art")
        const coverArt = await getCoverArt(item.id, coverRelation?.id)

        return {
          id: item.id,
          title: getBestTitle(item.attributes.title),
          description: getBestDescription(item.attributes.description),
          cover: coverArt,
          genres:
            item.attributes.tags
              ?.filter((tag: any) => tag.attributes.group === "genre")
              .map((tag: any) => getBestTitle(tag.attributes.name))
              .slice(0, 3) || [],
          latestChapter: item.attributes.lastChapter || "N/A",
          status: item.attributes.status,
          year: item.attributes.year,
          contentRating: item.attributes.contentRating,
        }
      }),
    )

    return { manga: mangaList, total: data.total }
  } catch (error) {
    console.error("Error searching manga:", error)
    return { manga: [], total: 0 }
  }
}

// Get popular manga
export async function getPopularManga(limit = 20): Promise<Manga[]> {
  try {
    const params = new URLSearchParams({
      limit: limit.toString(),
      "includes[]": "cover_art",
      "order[followedCount]": "desc",
      "contentRating[]": "safe",
      "contentRating[]": "suggestive",
      hasAvailableChapters: "true",
    })

    const response = await fetch(`${MANGADX_BASE_URL}/manga?${params}`)
    const data: MangaDexResponse<any> = await response.json()

    if (data.result !== "ok") {
      throw new Error("Failed to fetch popular manga")
    }

    const mangaList: Manga[] = await Promise.all(
      data.data.map(async (item: any) => {
        const coverRelation = item.relationships?.find((rel: any) => rel.type === "cover_art")
        const coverArt = await getCoverArt(item.id, coverRelation?.id)

        return {
          id: item.id,
          title: getBestTitle(item.attributes.title),
          description: getBestDescription(item.attributes.description),
          cover: coverArt,
          genres:
            item.attributes.tags
              ?.filter((tag: any) => tag.attributes.group === "genre")
              .map((tag: any) => getBestTitle(tag.attributes.name))
              .slice(0, 3) || [],
          latestChapter: item.attributes.lastChapter || "N/A",
          status: item.attributes.status,
          year: item.attributes.year,
          contentRating: item.attributes.contentRating,
        }
      }),
    )

    return mangaList
  } catch (error) {
    console.error("Error fetching popular manga:", error)
    return []
  }
}

// Get manga by ID
export async function getMangaById(id: string): Promise<Manga | null> {
  try {
    const params = new URLSearchParams({
      "includes[]": "cover_art",
    })

    const response = await fetch(`${MANGADX_BASE_URL}/manga/${id}?${params}`)
    const data = await response.json()

    if (data.result !== "ok") {
      throw new Error("Failed to fetch manga")
    }

    const item = data.data
    const coverRelation = item.relationships?.find((rel: any) => rel.type === "cover_art")
    const coverArt = await getCoverArt(item.id, coverRelation?.id)

    return {
      id: item.id,
      title: getBestTitle(item.attributes.title),
      description: getBestDescription(item.attributes.description),
      cover: coverArt,
      genres:
        item.attributes.tags
          ?.filter((tag: any) => tag.attributes.group === "genre")
          .map((tag: any) => getBestTitle(tag.attributes.name)) || [],
      latestChapter: item.attributes.lastChapter || "N/A",
      status: item.attributes.status,
      year: item.attributes.year,
      contentRating: item.attributes.contentRating,
    }
  } catch (error) {
    console.error("Error fetching manga by ID:", error)
    return null
  }
}

// Get chapters for a manga
export async function getMangaChapters(mangaId: string, limit = 20, offset = 0) {
  try {
    const params = new URLSearchParams({
      limit: limit.toString(),
      offset: offset.toString(),
      "translatedLanguage[]": "en",
      "order[chapter]": "desc",
    })

    const response = await fetch(`${MANGADX_BASE_URL}/manga/${mangaId}/feed?${params}`)
    const data: MangaDexResponse<any> = await response.json()

    if (data.result !== "ok") {
      throw new Error("Failed to fetch chapters")
    }

    return {
      chapters: data.data.map((chapter: any) => ({
        id: chapter.id,
        title: chapter.attributes.title || `Chapter ${chapter.attributes.chapter}`,
        chapter: chapter.attributes.chapter,
        volume: chapter.attributes.volume,
        publishAt: chapter.attributes.publishAt,
        pages: chapter.attributes.pages,
      })),
      total: data.total,
    }
  } catch (error) {
    console.error("Error fetching manga chapters:", error)
    return { chapters: [], total: 0 }
  }
}
