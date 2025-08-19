"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Search, Home, BookOpen, Info } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="relative">
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-primary to-accent animate-pulse"></div>
              <div className="absolute inset-0 h-8 w-8 rounded-full bg-gradient-to-r from-primary to-accent opacity-50 animate-ping"></div>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              SpaceManga
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-2 text-foreground hover:text-primary transition-colors">
              <Home size={18} />
              <span>Home</span>
            </Link>
            <Link
              href="/manga"
              className="flex items-center space-x-2 text-foreground hover:text-primary transition-colors"
            >
              <BookOpen size={18} />
              <span>Manga List</span>
            </Link>
            <Link
              href="/search"
              className="flex items-center space-x-2 text-foreground hover:text-primary transition-colors"
            >
              <Search size={18} />
              <span>Search</span>
            </Link>
            <Link
              href="/about"
              className="flex items-center space-x-2 text-foreground hover:text-primary transition-colors"
            >
              <Info size={18} />
              <span>About</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="/"
                className="flex items-center space-x-2 px-3 py-2 text-foreground hover:text-primary hover:bg-accent/10 rounded-md transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <Home size={18} />
                <span>Home</span>
              </Link>
              <Link
                href="/manga"
                className="flex items-center space-x-2 px-3 py-2 text-foreground hover:text-primary hover:bg-accent/10 rounded-md transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <BookOpen size={18} />
                <span>Manga List</span>
              </Link>
              <Link
                href="/search"
                className="flex items-center space-x-2 px-3 py-2 text-foreground hover:text-primary hover:bg-accent/10 rounded-md transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <Search size={18} />
                <span>Search</span>
              </Link>
              <Link
                href="/about"
                className="flex items-center space-x-2 px-3 py-2 text-foreground hover:text-primary hover:bg-accent/10 rounded-md transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <Info size={18} />
                <span>About</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
