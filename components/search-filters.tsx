"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Filter, X } from "lucide-react"

interface SearchFiltersProps {
  filters: {
    genres: string[]
    status: string[]
    contentRating: string[]
    year: { min?: number; max?: number }
    sortBy: string
  }
  onFiltersChange: (filters: any) => void
}

const availableGenres = [
  "Action",
  "Adventure",
  "Comedy",
  "Drama",
  "Fantasy",
  "Horror",
  "Mystery",
  "Romance",
  "Sci-Fi",
  "Slice of Life",
  "Sports",
  "Supernatural",
  "Thriller",
  "Historical",
  "Psychological",
  "Mecha",
  "School Life",
  "Martial Arts",
]

const statusOptions = [
  { value: "ongoing", label: "Ongoing" },
  { value: "completed", label: "Completed" },
  { value: "hiatus", label: "Hiatus" },
  { value: "cancelled", label: "Cancelled" },
]

const contentRatingOptions = [
  { value: "safe", label: "Safe" },
  { value: "suggestive", label: "Suggestive" },
  { value: "erotica", label: "Erotica" },
]

const sortOptions = [
  { value: "relevance", label: "Relevance" },
  { value: "title", label: "Title A-Z" },
  { value: "year", label: "Year" },
  { value: "followedCount", label: "Popularity" },
  { value: "rating", label: "Rating" },
  { value: "updatedAt", label: "Recently Updated" },
]

export function SearchFiltersComponent({ filters, onFiltersChange }: SearchFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const updateFilters = (key: string, value: any) => {
    const newFilters = { ...filters, [key]: value }
    onFiltersChange(newFilters)
  }

  const toggleGenre = (genre: string) => {
    const newGenres = filters.genres.includes(genre)
      ? filters.genres.filter((g) => g !== genre)
      : [...filters.genres, genre]
    updateFilters("genres", newGenres)
  }

  const toggleStatus = (status: string) => {
    const newStatus = filters.status.includes(status)
      ? filters.status.filter((s) => s !== status)
      : [...filters.status, status]
    updateFilters("status", newStatus)
  }

  const toggleContentRating = (rating: string) => {
    const newRating = filters.contentRating.includes(rating)
      ? filters.contentRating.filter((r) => r !== rating)
      : [...filters.contentRating, rating]
    updateFilters("contentRating", newRating)
  }

  const clearAllFilters = () => {
    onFiltersChange({
      genres: [],
      status: [],
      contentRating: [],
      year: {},
      sortBy: "relevance",
    })
  }

  const hasActiveFilters =
    filters.genres.length > 0 ||
    filters.status.length > 0 ||
    filters.contentRating.length > 0 ||
    filters.year.min ||
    filters.year.max ||
    filters.sortBy !== "relevance"

  return (
    <Card className="bg-card/50 backdrop-blur border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-primary" />
            Filter Pencarian
          </div>
          <Button variant="ghost" size="sm" onClick={() => setIsExpanded(!isExpanded)}>
            {isExpanded ? "Collapse" : "Expand"}
          </Button>
        </CardTitle>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="text-destructive hover:text-destructive"
          >
            <X className="w-4 h-4 mr-1" />
            Clear All
          </Button>
        )}
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Sort By */}
        <div>
          <Label className="text-sm font-medium mb-2 block">Urutkan</Label>
          <Select value={filters.sortBy} onValueChange={(value) => updateFilters("sortBy", value)}>
            <SelectTrigger className="bg-background/50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {isExpanded && (
          <>
            {/* Status */}
            <div>
              <Label className="text-sm font-medium mb-3 block">Status</Label>
              <div className="space-y-2">
                {statusOptions.map((option) => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={`status-${option.value}`}
                      checked={filters.status.includes(option.value)}
                      onCheckedChange={() => toggleStatus(option.value)}
                    />
                    <Label htmlFor={`status-${option.value}`} className="text-sm">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Content Rating */}
            <div>
              <Label className="text-sm font-medium mb-3 block">Content Rating</Label>
              <div className="space-y-2">
                {contentRatingOptions.map((option) => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={`rating-${option.value}`}
                      checked={filters.contentRating.includes(option.value)}
                      onCheckedChange={() => toggleContentRating(option.value)}
                    />
                    <Label htmlFor={`rating-${option.value}`} className="text-sm">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Year Range */}
            <div>
              <Label className="text-sm font-medium mb-3 block">Tahun Publikasi</Label>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label htmlFor="year-min" className="text-xs text-muted-foreground">
                    Dari
                  </Label>
                  <Input
                    id="year-min"
                    type="number"
                    placeholder="2000"
                    min="1900"
                    max={new Date().getFullYear()}
                    value={filters.year.min || ""}
                    onChange={(e) =>
                      updateFilters("year", {
                        ...filters.year,
                        min: e.target.value ? Number.parseInt(e.target.value) : undefined,
                      })
                    }
                    className="bg-background/50"
                  />
                </div>
                <div>
                  <Label htmlFor="year-max" className="text-xs text-muted-foreground">
                    Sampai
                  </Label>
                  <Input
                    id="year-max"
                    type="number"
                    placeholder="2024"
                    min="1900"
                    max={new Date().getFullYear()}
                    value={filters.year.max || ""}
                    onChange={(e) =>
                      updateFilters("year", {
                        ...filters.year,
                        max: e.target.value ? Number.parseInt(e.target.value) : undefined,
                      })
                    }
                    className="bg-background/50"
                  />
                </div>
              </div>
            </div>

            {/* Genres */}
            <div>
              <Label className="text-sm font-medium mb-3 block">Genre</Label>
              <div className="flex flex-wrap gap-2">
                {availableGenres.map((genre) => (
                  <Badge
                    key={genre}
                    variant={filters.genres.includes(genre) ? "default" : "outline"}
                    className={`cursor-pointer transition-colors ${
                      filters.genres.includes(genre)
                        ? "bg-primary text-primary-foreground hover:bg-primary/80"
                        : "hover:bg-primary/20 hover:text-primary"
                    }`}
                    onClick={() => toggleGenre(genre)}
                  >
                    {genre}
                  </Badge>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Active Filters Summary */}
        {hasActiveFilters && (
          <div>
            <Label className="text-sm font-medium mb-2 block">Filter Aktif</Label>
            <div className="flex flex-wrap gap-1">
              {filters.genres.map((genre) => (
                <Badge key={genre} variant="secondary" className="text-xs">
                  {genre}
                  <X className="w-3 h-3 ml-1 cursor-pointer" onClick={() => toggleGenre(genre)} />
                </Badge>
              ))}
              {filters.status.map((status) => (
                <Badge key={status} variant="secondary" className="text-xs">
                  {status}
                  <X className="w-3 h-3 ml-1 cursor-pointer" onClick={() => toggleStatus(status)} />
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
