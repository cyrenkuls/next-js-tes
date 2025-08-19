"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Star } from "lucide-react"
import Link from "next/link"

interface MangaCardProps {
  id: string
  title: string
  cover: string
  genres: string[]
  latestChapter: string
  rating?: number
  status: "ongoing" | "completed" | "hiatus" | "cancelled"
}

export function MangaCard({ id, title, cover, genres, latestChapter, rating, status }: MangaCardProps) {
  const statusColors = {
    ongoing: "bg-green-500/20 text-green-400 border-green-500/30",
    completed: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    hiatus: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    cancelled: "bg-red-500/20 text-red-400 border-red-500/30",
  }

  return (
    <Link href={`/manga/${id}`}>
      <Card className="group relative overflow-hidden bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-lg hover:shadow-primary/20 transform hover:scale-105 hover:-translate-y-2 cursor-pointer">
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={cover || "/placeholder.svg"}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Status badge */}
          <Badge
            className={`absolute top-2 right-2 ${statusColors[status]} backdrop-blur-sm transition-all duration-300 group-hover:scale-110`}
            variant="outline"
          >
            {status}
          </Badge>

          {/* Rating */}
          {rating && (
            <div className="absolute top-2 left-2 flex items-center space-x-1 bg-background/80 backdrop-blur-sm rounded-full px-2 py-1 transition-all duration-300 group-hover:scale-110">
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              <span className="text-xs font-medium">{rating.toFixed(1)}</span>
            </div>
          )}

          {/* Hover overlay with latest chapter */}
          <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>Chapter {latestChapter}</span>
            </div>
          </div>
        </div>

        <CardContent className="p-4">
          <h3 className="font-semibold text-sm mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-300">
            {title}
          </h3>

          {/* Genres */}
          <div className="flex flex-wrap gap-1 mb-2">
            {genres.slice(0, 2).map((genre, index) => (
              <Badge
                key={genre}
                variant="secondary"
                className="text-xs bg-secondary/50 text-secondary-foreground hover:bg-primary/20 hover:text-primary transition-all duration-300 transform group-hover:scale-105"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {genre}
              </Badge>
            ))}
            {genres.length > 2 && (
              <Badge
                variant="secondary"
                className="text-xs bg-secondary/50 text-secondary-foreground transition-all duration-300 transform group-hover:scale-105"
              >
                +{genres.length - 2}
              </Badge>
            )}
          </div>
        </CardContent>

        {/* Cosmic glow effect on hover */}
        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </Card>
    </Link>
  )
}
