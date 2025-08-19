"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, BookOpen, Loader2 } from "lucide-react"

interface Chapter {
  id: string
  title: string
  chapter: string
  volume: string | null
  publishAt: string
  pages: number
}

interface ChapterListProps {
  mangaId: string
}

export function ChapterList({ mangaId }: ChapterListProps) {
  const [chapters, setChapters] = useState<Chapter[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [offset, setOffset] = useState(0)
  const [loadingMore, setLoadingMore] = useState(false)

  const limit = 20

  useEffect(() => {
    fetchChapters(0, true)
  }, [mangaId])

  const fetchChapters = async (newOffset: number, reset = false) => {
    try {
      if (reset) {
        setIsLoading(true)
      } else {
        setLoadingMore(true)
      }

      const response = await fetch(`/api/manga/${mangaId}/chapters?limit=${limit}&offset=${newOffset}`)
      const data = await response.json()

      if (reset) {
        setChapters(data.chapters || [])
      } else {
        setChapters((prev) => [...prev, ...(data.chapters || [])])
      }

      setTotal(data.total || 0)
      setOffset(newOffset)
    } catch (error) {
      console.error("Error fetching chapters:", error)
    } finally {
      setIsLoading(false)
      setLoadingMore(false)
    }
  }

  const loadMore = () => {
    const newOffset = offset + limit
    fetchChapters(newOffset, false)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  if (isLoading) {
    return (
      <Card className="bg-card/50 backdrop-blur border-border/50">
        <CardHeader>
          <CardTitle className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Chapter List
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-card/50 backdrop-blur border-border/50">
      <CardHeader>
        <CardTitle className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Chapter List ({total} chapters)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {chapters.map((chapter) => (
            <div
              key={chapter.id}
              className="flex items-center justify-between p-4 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors border border-border/30 hover:border-primary/30 group cursor-pointer"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <BookOpen className="w-4 h-4 text-primary" />
                  <span className="font-medium group-hover:text-primary transition-colors">
                    Chapter {chapter.chapter}
                    {chapter.volume && ` (Vol. ${chapter.volume})`}
                  </span>
                </div>
                {chapter.title && chapter.title !== `Chapter ${chapter.chapter}` && (
                  <p className="text-sm text-muted-foreground mb-2">{chapter.title}</p>
                )}
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{formatDate(chapter.publishAt)}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {chapter.pages} pages
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>

        {chapters.length < total && (
          <div className="text-center mt-6">
            <Button
              onClick={loadMore}
              disabled={loadingMore}
              variant="outline"
              className="border-primary/50 text-primary hover:bg-primary/10 bg-transparent"
            >
              {loadingMore ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Loading...
                </>
              ) : (
                `Load More (${chapters.length}/${total})`
              )}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
