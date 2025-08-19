import { Navbar } from "@/components/navbar"
import { FloatingElements } from "@/components/floating-elements"
import { ScrollReveal } from "@/components/scroll-reveal"
import { CosmicCursor } from "@/components/cosmic-cursor"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Star, Zap, Globe } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen relative">
      <FloatingElements />
      <CosmicCursor />
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="container mx-auto text-center relative z-10">
          <ScrollReveal>
            <div className="relative">
              {/* Floating planets decoration */}
              <div className="absolute -top-10 -left-10 w-20 h-20 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 animate-bounce" />
              <div className="absolute -top-5 -right-5 w-12 h-12 rounded-full bg-gradient-to-r from-accent/30 to-primary/30 animate-pulse" />

              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-pulse">
                Jelajahi Alam Semesta Manga
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Temukan koleksi manga Indonesia terlengkap dalam tema luar angkasa yang memukau
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-primary/25"
                >
                  Mulai Eksplorasi
                  <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={20} />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/10 bg-transparent transform hover:scale-105 transition-all duration-300"
                >
                  Lihat Koleksi
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 relative z-10">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Fitur Unggulan
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8">
            <ScrollReveal delay={100}>
              <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-lg hover:shadow-primary/20 transform hover:scale-105 hover:-translate-y-2 group">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                    <Star className="text-primary-foreground" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    Koleksi Terlengkap
                  </h3>
                  <p className="text-muted-foreground">
                    Ribuan manga Indonesia dengan update otomatis dari berbagai sumber terpercaya
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-lg hover:shadow-primary/20 transform hover:scale-105 hover:-translate-y-2 group">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                    <Zap className="text-primary-foreground" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    Performa Cepat
                  </h3>
                  <p className="text-muted-foreground">
                    Loading super cepat dengan teknologi modern untuk pengalaman membaca yang lancar
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-lg hover:shadow-primary/20 transform hover:scale-105 hover:-translate-y-2 group">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                    <Globe className="text-primary-foreground" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">Responsif</h3>
                  <p className="text-muted-foreground">
                    Tampilan optimal di semua perangkat - desktop, tablet, dan smartphone
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 px-4 relative z-10">
        <div className="container mx-auto text-center">
          <ScrollReveal>
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="h-6 w-6 rounded-full bg-gradient-to-r from-primary to-accent animate-spin" />
              <span className="text-lg font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                SpaceManga
              </span>
            </div>
            <p className="text-muted-foreground">© 2024 SpaceManga. Jelajahi alam semesta manga Indonesia.</p>
          </ScrollReveal>
        </div>
      </footer>
    </div>
  )
}
