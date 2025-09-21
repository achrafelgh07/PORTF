"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Smartphone, Car, Building } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function ProjectsSection() {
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

  const projects = [
    {
      title: "Application Mobile de Réservation de Tickets",
      description:
        "Application mobile complète pour la réservation de tickets de matchs avec authentification sécurisée et interface utilisateur intuitive.",
      icon: Smartphone,
      technologies: ["React Native", "Node.js", "Express.js", "JWT", "MongoDB"],
      type: "Projet de Fin d'Études",
      image: "/mobile-app-interface-for-ticket-booking-with-moder.jpg",
      features: ["Authentification JWT", "Interface responsive", "Paiement sécurisé", "Notifications push"],
    },
    {
      title: "Site Web de Location de Voitures",
      description:
        "Plateforme web développée avec Laravel suivant l'architecture MVC pour la gestion de location de véhicules.",
      icon: Car,
      technologies: ["Laravel", "PHP", "MySQL", "Bootstrap", "JavaScript"],
      type: "Stage d'Initiation",
      image: "/car-rental-website-interface-with-vehicle-listings.jpg",
      features: ["Architecture MVC", "Gestion des réservations", "Panel administrateur", "Recherche avancée"],
    },
    {
      title: "Application de Gestion d'Établissement (ENT)",
      description:
        "Solution web complète pour la gestion d'établissements scolaires avec modules étudiants, professeurs et administration.",
      icon: Building,
      technologies: ["PHP", "MySQL", "JavaScript", "CSS3", "AJAX"],
      type: "Stage Technique - TeraBytes",
      image: "/school-management-system-dashboard-interface.jpg",
      features: ["Gestion multi-utilisateurs", "Tableau de bord", "Rapports automatisés", "Interface responsive"],
    },
  ]

  return (
    <section id="projects" ref={sectionRef} className="py-20 bg-card/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Mes Projets</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Découvrez les projets que j'ai développés durant ma formation et mes stages
            </p>
          </div>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={project.title}
                className={`group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden ${
                  isVisible ? "animate-fade-in-up" : ""
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <div className="w-10 h-10 bg-primary/90 rounded-lg flex items-center justify-center">
                      <project.icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-background/90 text-foreground">
                      {project.type}
                    </Badge>
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-balance">{project.title}</CardTitle>
                  <CardDescription className="text-pretty">{project.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Technologies */}
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-2">Technologies utilisées</h4>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-2">Fonctionnalités clés</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
