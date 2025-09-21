"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Database, Server, Smartphone } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function SkillsSection() {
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

  const skillCategories = [
    {
      title: "Langages de Programmation",
      icon: Code,
      skills: ["JavaScript", "PHP", "Java", "Python", "C++", "C", "HTML/CSS"],
      color: "bg-blue-500/10 text-blue-600",
    },
    {
      title: "Frameworks & Technologies",
      icon: Server,
      skills: ["Laravel", "React Native", "Node.js", "Express.js", "Java EE", "Flask", "Docker"],
      color: "bg-green-500/10 text-green-600",
    },
    {
      title: "Bases de Données",
      icon: Database,
      skills: ["MySQL", "Oracle", "MongoDB", "PostgreSQL"],
      color: "bg-purple-500/10 text-purple-600",
    },
    {
      title: "Outils & Systèmes",
      icon: Smartphone,
      skills: ["Linux", "Windows", "Git", "JWT", "REST API", "MVC"],
      color: "bg-orange-500/10 text-orange-600",
    },
  ]

  return (
    <section id="skills" ref={sectionRef} className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Compétences Techniques</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Technologies et outils que je maîtrise pour créer des solutions innovantes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, index) => (
              <Card
                key={category.title}
                className={`hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                  isVisible ? "animate-fade-in-up" : ""
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="text-center pb-4">
                  <div
                    className={`w-12 h-12 mx-auto rounded-lg ${category.color} flex items-center justify-center mb-3`}
                  >
                    <category.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-balance">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Skills */}
          <div className="mt-16 text-center">
            <h3 className="text-xl font-semibold text-foreground mb-6">Compétences Transversales</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Travail d'équipe",
                "Service client de qualité",
                "Résolution de problèmes",
                "Communication multilingue",
                "Gestion de projet",
                "Veille technologique",
              ].map((skill) => (
                <Badge
                  key={skill}
                  className="bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
