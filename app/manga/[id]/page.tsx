"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { ChapterList } from "@/components/chapter-list"
import { MangaDetailSkeleton } from "@/components/loading-skeleton"
import { FloatingElements } from "@/components/floating-elements"
import { ScrollReveal } from "@/components/scroll-reveal"
import { CosmicCursor } from "@/components/cosmic-cursor"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Star, Calendar, BookOpen, Heart, Share2 } from "lucide-react"
import Link from "next/link"
import type { Manga } from "@/lib/types/manga"

export default function MangaDetailPage() {
  const params = useParams()
  const mangaId = params.id as string

  const [manga, setManga] = useState<Manga | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (mangaId) {
      fetchMangaDetails()
    }
  }, [mangaId])

  const fetchMangaDetails = async () => {
    try {
      setIsLoading(true)
      setError(null)

      const response = await fetch(`/api/manga/${mangaId}`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch manga details")
      }

      setManga(data.manga)
    } catch (error) {
      console.error("Error fetching manga details:", error)
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ongoing":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "completed":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "hiatus":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "cancelled":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen relative">
        <FloatingElements />
        <CosmicCursor />
        <Navbar />
        <div className="container mx-auto px-4 py-8 relative z-10">
          <MangaDetailSkeleton />
        </div>
      </div>
    )
  }

  if (error || !manga) {
    return (
      <div className="min-h-screen relative">
        <FloatingElements />
        <CosmicCursor />
        <Navbar />
        <div className="container mx-auto px-4 py-8 relative z-10">
          <ScrollReveal>
            <div className="text-center py-20">
              <h1 className="text-2xl font-bold text-destructive mb-4">Error</h1>
              <p className="text-muted-foreground mb-6">{error || "Manga not found"}</p>
              <Link href="/manga">
                <Button
                  variant="outline"
                  className="border-primary/50 text-primary hover:bg-primary/10 bg-transparent transform hover:scale-105 transition-all duration-300"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Manga List
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative">
      <FloatingElements />
      <CosmicCursor />
      <Navbar />

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Back Button */}
        <ScrollReveal>
          <Link
            href="/manga"
            className="inline-flex items-center text-primary hover:text-primary/80 mb-6 transform hover:scale-105 transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Manga List
          </Link>
        </ScrollReveal>

        {/* Manga Header */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Cover Image */}
          <ScrollReveal>
            <div className="lg:col-span-1">
              <Card className="overflow-hidden bg-card/50 backdrop-blur border-border/50 transform hover:scale-105 transition-all duration-500 hover:shadow-lg hover:shadow-primary/20">
                <div className="aspect-[3/4] relative group">
                  <img
                    src={manga.cover || "/placeholder.svg"}
                    alt={manga.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </Card>

              {/* Action Buttons */}
              <div className="flex gap-2 mt-4">
                <Button className="flex-1 bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80 transform hover:scale-105 transition-all duration-300">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Read Now
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-primary/50 text-primary hover:bg-primary/10 bg-transparent transform hover:scale-110 transition-all duration-300"
                >
                  <Heart className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-primary/50 text-primary hover:bg-primary/10 bg-transparent transform hover:scale-110 transition-all duration-300"
                >
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </ScrollReveal>

          {/* Manga Info */}
          <ScrollReveal delay={200}>
            <div className="lg:col-span-2">
              <div className="space-y-6">
                {/* Title and Status */}
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {manga.title}
                  </h1>
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge className={getStatusColor(manga.status)} variant="outline">
                      {manga.status}
                    </Badge>
                    {manga.year && (
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>{manga.year}</span>
                      </div>
                    )}
                    {manga.rating && (
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{manga.rating.toFixed(1)}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Genres */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-primary">Genres</h3>
                  <div className="flex flex-wrap gap-2">
                    {manga.genres.map((genre, index) => (
                      <Badge
                        key={genre}
                        variant="secondary"
                        className="bg-secondary/50 text-secondary-foreground hover:bg-primary/20 hover:text-primary transition-all duration-300 transform hover:scale-105"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        {genre}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-primary">Synopsis</h3>
                  <Card className="bg-card/30 backdrop-blur border-border/50 hover:border-primary/30 transition-all duration-300">
                    <CardContent className="p-4">
                      <p className="text-muted-foreground leading-relaxed">
                        {manga.description || "No description available for this manga."}
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "Latest Chapter", value: manga.latestChapter },
                    { label: "Status", value: manga.status },
                    { label: "Rating", value: manga.contentRating },
                    { label: "Year", value: manga.year || "N/A" },
                  ].map((stat, index) => (
                    <Card
                      key={stat.label}
                      className="bg-card/30 backdrop-blur border-border/50 hover:border-primary/30 transition-all duration-300 transform hover:scale-105"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                        <div className="text-sm text-muted-foreground">{stat.label}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Chapter List */}
        <ScrollReveal delay={400}>
          <ChapterList mangaId={mangaId} />
        </ScrollReveal>
      </div>
    </div>
  )
}
