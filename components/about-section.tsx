"use client"

import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, Globe } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-card/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">À propos de moi</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Découvrez mon parcours et ma passion pour le développement
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative">
                <div className="w-80 h-80 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 p-2">
                  <img
                    src="/profile.jpg"
                    alt="Achraf El Ghajdaoui - About"
                    className="w-full h-full rounded-xl object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">DEV</span>
                </div>
              </div>
            </div>

            {/* About Content */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">Développeur Full-Stack Passionné</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Développeur junior motivé, passionné par le développement web et mobile. Je souhaite rejoindre une
                  entreprise innovante pour approfondir mes compétences techniques dans un cadre professionnel
                  stimulant.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Spécialisé dans les technologies modernes comme Laravel, React Native, et Node.js, j'aime créer des
                  solutions élégantes et efficaces pour résoudre des problèmes complexes.
                </p>
              </div>

              {/* Contact Info */}
              <Card>
                <CardContent className="p-6">
                  <h4 className="font-semibold text-foreground mb-4">Informations de contact</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">Hay lalla meryem block 'B' Benslimane</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Phone className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">07 02 51 78 28</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Mail className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">achrafelghajdaoui@gmail.com</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Globe className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">Français (Natif), Anglais (B2), Arabe (Bon)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Interests */}
              <div>
                <h4 className="font-semibold text-foreground mb-3">Centres d'intérêt</h4>
                <div className="flex flex-wrap gap-2">
                  {["Football", "Voyage", "Fitness & Musculation", "Technologies"].map((interest) => (
                    <span
                      key={interest}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
