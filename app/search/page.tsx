"use client"

import type React from "react"

import { useState, useEffect, useCallback } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { MangaGrid } from "@/components/manga-grid"
import { SearchFiltersComponent } from "@/components/search-filters"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Search, Loader2, TrendingUp, Clock } from "lucide-react"
import type { Manga } from "@/lib/types/manga"

interface SearchFilters {
  genres: string[]
  status: string[]
  contentRating: string[]
  year: { min?: number; max?: number }
  sortBy: string
}

export default function SearchPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const initialQuery = searchParams.get("q") || ""

  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const [searchResults, setSearchResults] = useState<Manga[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [total, setTotal] = useState(0)
  const [filters, setFilters] = useState<SearchFilters>({
    genres: [],
    status: [],
    contentRating: [],
    year: {},
    sortBy: "relevance",
  })
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [popularSearches] = useState([
    "One Piece",
    "Naruto",
    "Attack on Titan",
    "Demon Slayer",
    "My Hero Academia",
    "Dragon Ball",
  ])

  useEffect(() => {
    // Load recent searches from localStorage
    const saved = localStorage.getItem("recentSearches")
    if (saved) {
      setRecentSearches(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    if (initialQuery) {
      performSearch(initialQuery)
    }
  }, [initialQuery])

  const saveRecentSearch = (query: string) => {
    if (!query.trim()) return

    const updated = [query, ...recentSearches.filter((s) => s !== query)].slice(0, 10)
    setRecentSearches(updated)
    localStorage.setItem("recentSearches", JSON.stringify(updated))
  }

  const performSearch = useCallback(
    async (query: string, searchFilters = filters) => {
      if (!query.trim()) {
        setSearchResults([])
        setTotal(0)
        return
      }

      try {
        setIsSearching(true)

        const params = new URLSearchParams({
          q: query,
          limit: "24",
        })

        // Add filters to search params
        if (searchFilters.genres.length > 0) {
          searchFilters.genres.forEach((genre) => params.append("genre", genre))
        }
        if (searchFilters.status.length > 0) {
          searchFilters.status.forEach((status) => params.append("status", status))
        }
        if (searchFilters.contentRating.length > 0) {
          searchFilters.contentRating.forEach((rating) => params.append("contentRating", rating))
        }
        if (searchFilters.year.min) {
          params.append("yearMin", searchFilters.year.min.toString())
        }
        if (searchFilters.year.max) {
          params.append("yearMax", searchFilters.year.max.toString())
        }
        params.append("sortBy", searchFilters.sortBy)

        const response = await fetch(`/api/manga/search?${params}`)
        const data = await response.json()

        setSearchResults(data.manga || [])
        setTotal(data.total || 0)
        saveRecentSearch(query)

        // Update URL
        const url = new URL(window.location.href)
        url.searchParams.set("q", query)
        router.replace(url.pathname + url.search)
      } catch (error) {
        console.error("Error searching manga:", error)
        setSearchResults([])
        setTotal(0)
      } finally {
        setIsSearching(false)
      }
    },
    [filters, router],
  )

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    performSearch(searchQuery)
  }

  const handleFilterChange = (newFilters: SearchFilters) => {
    setFilters(newFilters)
    if (searchQuery.trim()) {
      performSearch(searchQuery, newFilters)
    }
  }

  const clearRecentSearches = () => {
    setRecentSearches([])
    localStorage.removeItem("recentSearches")
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Pencarian Manga
          </h1>
          <p className="text-muted-foreground text-lg">Temukan manga favorit dengan pencarian dan filter canggih</p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
            <Input
              placeholder="Cari manga berdasarkan judul, genre, atau author..."
              className="pl-12 pr-20 h-14 text-lg bg-card/50 backdrop-blur border-border/50 focus:border-primary/50"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button
              type="submit"
              disabled={isSearching}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80"
            >
              {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search size={16} />}
            </Button>
          </div>
        </form>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <SearchFiltersComponent filters={filters} onFiltersChange={handleFilterChange} />

            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <Card className="bg-card/50 backdrop-blur border-border/50 mt-6">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary" />
                      Pencarian Terakhir
                    </h3>
                    <Button variant="ghost" size="sm" onClick={clearRecentSearches} className="text-xs">
                      Clear
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {recentSearches.slice(0, 5).map((search, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setSearchQuery(search)
                          performSearch(search)
                        }}
                        className="block w-full text-left text-sm text-muted-foreground hover:text-primary transition-colors p-2 rounded hover:bg-secondary/20"
                      >
                        {search}
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Popular Searches */}
            <Card className="bg-card/50 backdrop-blur border-border/50 mt-6">
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  Pencarian Populer
                </h3>
                <div className="space-y-2">
                  {popularSearches.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSearchQuery(search)
                        performSearch(search)
                      }}
                      className="block w-full text-left text-sm text-muted-foreground hover:text-primary transition-colors p-2 rounded hover:bg-secondary/20"
                    >
                      {search}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Search Results */}
          <div className="lg:col-span-3">
            {searchQuery && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-2">
                  Hasil untuk "{searchQuery}"
                  {total > 0 && <span className="text-muted-foreground ml-2">({total} hasil)</span>}
                </h2>
              </div>
            )}

            {isSearching ? (
              <div className="flex justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : searchQuery && searchResults.length > 0 ? (
              <MangaGrid manga={searchResults} />
            ) : searchQuery && searchResults.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 flex items-center justify-center">
                  <Search className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Tidak ada hasil ditemukan</h3>
                <p className="text-muted-foreground mb-4">
                  Coba gunakan kata kunci yang berbeda atau ubah filter pencarian
                </p>
                <Button
                  onClick={() => {
                    setSearchQuery("")
                    setSearchResults([])
                    setFilters({
                      genres: [],
                      status: [],
                      contentRating: [],
                      year: {},
                      sortBy: "relevance",
                    })
                  }}
                  variant="outline"
                  className="border-primary/50 text-primary hover:bg-primary/10 bg-transparent"
                >
                  Reset Pencarian
                </Button>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 flex items-center justify-center">
                  <Search className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Mulai Pencarian</h3>
                <p className="text-muted-foreground">Masukkan kata kunci untuk mencari manga favorit Anda</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
