"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { MangaGrid } from "@/components/manga-grid"
import { MangaGridSkeleton } from "@/components/loading-skeleton"
import { FloatingElements } from "@/components/floating-elements"
import { ScrollReveal } from "@/components/scroll-reveal"
import { CosmicCursor } from "@/components/cosmic-cursor"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter, Loader2 } from "lucide-react"
import type { Manga } from "@/lib/types/manga"

export default function MangaListPage() {
  const [popularManga, setPopularManga] = useState<Manga[]>([])
  const [searchResults, setSearchResults] = useState<Manga[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [isSearching, setIsSearching] = useState(false)

  useEffect(() => {
    fetchPopularManga()
  }, [])

  const fetchPopularManga = async () => {
    try {
      setIsLoading(true)
      const response = await fetch("/api/manga/popular?limit=24")
      const data = await response.json()
      setPopularManga(data.manga || [])
    } catch (error) {
      console.error("Error fetching popular manga:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([])
      return
    }

    try {
      setIsSearching(true)
      const response = await fetch(`/api/manga/search?q=${encodeURIComponent(query)}&limit=20`)
      const data = await response.json()
      setSearchResults(data.manga || [])
    } catch (error) {
      console.error("Error searching manga:", error)
      setSearchResults([])
    } finally {
      setIsSearching(false)
    }
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSearch(searchQuery)
  }

  return (
    <div className="min-h-screen relative">
      <FloatingElements />
      <CosmicCursor />
      <Navbar />

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <ScrollReveal>
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Koleksi Manga
            </h1>
            <p className="text-muted-foreground text-lg">Jelajahi ribuan manga terbaik dari seluruh dunia</p>
          </div>
        </ScrollReveal>

        {/* Search and Filter */}
        <ScrollReveal delay={100}>
          <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                placeholder="Cari manga favorit..."
                className="pl-10 bg-card/50 backdrop-blur border-border/50 focus:border-primary/50 transition-all duration-300 focus:shadow-lg focus:shadow-primary/10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button
              type="submit"
              disabled={isSearching}
              className="bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80 transform hover:scale-105 transition-all duration-300"
            >
              {isSearching ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Search size={20} className="mr-2" />}
              Cari
            </Button>
            <Button
              variant="outline"
              className="border-primary/50 text-primary hover:bg-primary/10 bg-transparent transform hover:scale-105 transition-all duration-300"
            >
              <Filter size={20} className="mr-2" />
              Filter
            </Button>
          </form>
        </ScrollReveal>

        {/* Search Results */}
        {searchQuery && (
          <ScrollReveal delay={200}>
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Hasil Pencarian "{searchQuery}"
              </h2>
              {isSearching ? (
                <MangaGridSkeleton count={8} />
              ) : searchResults.length > 0 ? (
                <MangaGrid manga={searchResults} />
              ) : (
                <p className="text-muted-foreground text-center py-8">Tidak ada manga yang ditemukan</p>
              )}
            </div>
          </ScrollReveal>
        )}

        {/* Popular Manga */}
        <ScrollReveal delay={300}>
          {isLoading ? (
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Manga Populer
              </h2>
              <MangaGridSkeleton count={12} />
            </div>
          ) : (
            <MangaGrid manga={popularManga} title="Manga Populer" />
          )}
        </ScrollReveal>
      </div>
    </div>
  )
}
