"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Briefcase, Calendar, MapPin } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function ExperienceSection() {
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

  const education = [
    {
      title: "DUT en Génie Informatique",
      institution: "EST Kénitra",
      period: "2023-2025",
      status: "Complété",
      description: "Formation complète en développement logiciel, bases de données, et technologies web.",
      type: "education",
    },
  
    {
      title: "Baccalauréat Sciences PC",
      institution: "Mention Bien",
      period: "2022",
      status: "Diplômé",
      description: "Baccalauréat en Sciences Physiques et Chimie avec mention Bien.",
      type: "education",
    },
  ]

  const experience = [
    {
      title: "Stage d'Initiation",
      company: "Département Informatique, Province de Benslimane",
      period: "2024 for 1 Month",
      status: "Complété",
      description: "Développement d'un site web de location de voitures utilisant Laravel et l'architecture MVC.",
      technologies: ["Laravel", "PHP", "MySQL", "TailwindCSS"],
      type: "experience",
    },
    {
      title: "Stage Technique",
      company: "TeraBytes",
      period: "2025 for 4 Months",
      status: "Complété",
      description:
        "Développement d'une application web de gestion d'établissement (ENT) avec interface administrateur complète.",
      technologies: ["React", "MongoDB", "JWT", "Flask"],
      type: "experience",
    },
    {
      title: "Projet PFE",
      company: "TeraBytes",
      period: "2025 for 4 Months",
      status: "Complété",
      description:
        "Développement d'une application web de gestion d'établissement (ENT) avec interface administrateur complète.",
      technologies: ["React", "MongoDB", "JWT", "Flask"],
      type: "experience",
    },
   
  ]

  return (
    <section id="experience" ref={sectionRef} className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Formation & Expérience</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Mon parcours académique et professionnel dans le domaine informatique
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Education */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground">Formation</h3>
              </div>

              <div className="space-y-6">
                {education.map((item, index) => (
                  <Card
                    key={item.title}
                    className={`hover:shadow-md transition-all duration-300 ${
                      isVisible ? "animate-slide-in-left" : ""
                    }`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg font-semibold text-balance">{item.title}</CardTitle>
                          <CardDescription className="flex items-center gap-2 mt-1">
                            <MapPin className="h-4 w-4" />
                            {item.institution}
                          </CardDescription>
                        </div>
                        <Badge variant={item.status === "En cours" ? "default" : "secondary"} className="ml-2">
                          {item.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        {item.period}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <Briefcase className="h-5 w-5 text-secondary" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground">Expérience</h3>
              </div>

              <div className="space-y-6">
                {experience.map((item, index) => (
                  <Card
                    key={item.title}
                    className={`hover:shadow-md transition-all duration-300 ${
                      isVisible ? "animate-slide-in-left" : ""
                    }`}
                    style={{ animationDelay: `${(index + 3) * 0.1}s` }}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg font-semibold text-balance">{item.title}</CardTitle>
                          <CardDescription className="flex items-center gap-2 mt-1">
                            <MapPin className="h-4 w-4" />
                            {item.company}
                          </CardDescription>
                        </div>
                        <Badge variant="secondary" className="ml-2">
                          {item.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        {item.period}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                      <div>
                        <h4 className="text-sm font-medium text-foreground mb-2">Technologies utilisées</h4>
                        <div className="flex flex-wrap gap-1">
                          {item.technologies.map((tech) => (
                            <Badge key={tech} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
