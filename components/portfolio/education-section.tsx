"use client"

import { motion } from "framer-motion"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { GraduationCap, Award, BookOpen } from "lucide-react"

export function EducationSection() {
  const { ref, isInView } = useScrollAnimation<HTMLElement>()

  const education = [
    {
      degree: "MBA in AI and Business Analytics",
      institution: "Middlesex University, Dubai",
      period: "2025 - 2026",
      icon: GraduationCap,
      current: true,
    },
    {
      degree: "B.Tech in Information and Communication Technology",
      institution: "DAIICT - Dhirubhai Ambani Institute",
      period: "2019 - 2023",
      grade: "CPI: 7.31",
      icon: BookOpen,
      current: false,
    },
  ]

  const certifications = [
    {
      name: "NISM Series XVI: Commodity Derivatives",
      issuer: "National Institute of Securities Markets",
      validity: "Valid Until: January 18th, 2027",
      icon: Award,
      link: "https://drive.google.com/file/d/1_5gpKQ7t6D-dgOCLQKHtmkUmHnMPzjnN/view?usp=sharing",
    },
    {
      name: "Financial Markets",
      issuer: "Coursera",
      validity: "Completed",
      icon: Award,
      link: "https://drive.google.com/file/d/1xIAIVXu_yDnAljZaWX3HlY2108Os9htu/view?usp=sharing",
    },
    {
      name: "Product Management Essentials",
      issuer: "Coursera",
      validity: "Completed",
      icon: Award,
      link: "https://drive.google.com/file/d/1NovWR8ZEQQQ9KIOVvF1T4wzSleSPdL5x/view?usp=sharing",
    },
  ]

  return (
    <section ref={ref} id="education" className="py-16 md:py-32 bg-secondary/30 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-20"
        >
          <span className="text-gold tracking-[0.3em] uppercase text-xs md:text-sm font-medium">Background</span>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-serif font-bold mt-3 md:mt-4">
            Education & <span className="text-gold">Certifications</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Education */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-2xl font-serif font-semibold mb-5 md:mb-8 flex items-center gap-2 md:gap-3"
            >
              <GraduationCap className="w-5 h-5 md:w-6 md:h-6 text-gold shrink-0" />
              Academic Journey
            </motion.h3>

            <div className="space-y-4 lg:space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="group relative p-4 lg:p-6 bg-card border border-border hover:border-gold/50 transition-all duration-500"
                >
                  {/* Current badge */}
                  {edu.current && (
                    <div className="absolute top-3 right-3 lg:top-4 lg:right-4 px-2 lg:px-3 py-1 bg-gold text-primary-foreground text-xs font-medium font-sans">
                      Current
                    </div>
                  )}

                  <div className="flex items-start gap-3 lg:gap-4">
                    <div className="p-2 lg:p-3 bg-gold/10 text-gold group-hover:bg-gold group-hover:text-primary-foreground transition-all duration-300 shrink-0">
                      <edu.icon className="w-4 h-4 lg:w-5 lg:h-5" />
                    </div>
                    <div className="min-w-0 pr-16 lg:pr-20">
                      <h4 className="font-serif font-semibold text-sm lg:text-lg">{edu.degree}</h4>
                      <p className="text-gold text-xs lg:text-sm font-medium mt-1 font-sans">{edu.institution}</p>
                      <p className="text-muted-foreground text-xs lg:text-sm mt-1 font-sans">{edu.period}</p>
                      {edu.grade && (
                        <p className="text-gold/80 text-xs lg:text-sm mt-1 font-medium font-sans">{edu.grade}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-2xl font-serif font-semibold mb-5 md:mb-8 flex items-center gap-2 md:gap-3"
            >
              <Award className="w-5 h-5 md:w-6 md:h-6 text-gold shrink-0" />
              Professional Certifications
            </motion.h3>

            <div className="space-y-3 lg:space-y-4">
              {certifications.map((cert, index) => (
                <motion.a
                  key={cert.name}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.02, x: -10 }}
                  className="group block p-3 lg:p-5 bg-card border border-border hover:border-gold/50 transition-all duration-500 cursor-pointer"
                >
                  <div className="flex items-center gap-3 lg:gap-4">
                    <div className="p-2 bg-gold/10 text-gold group-hover:bg-gold group-hover:text-primary-foreground transition-all duration-300 shrink-0">
                      <cert.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif font-medium text-sm lg:text-base group-hover:text-gold transition-colors">{cert.name}</h4>
                      <div className="flex flex-col lg:flex-row lg:flex-wrap lg:items-center gap-0.5 lg:gap-2 mt-1">
                        <span className="text-muted-foreground text-xs lg:text-sm font-sans">{cert.issuer}</span>
                        <span className="hidden lg:inline text-gold/60">•</span>
                        <span className="text-gold/70 text-xs lg:text-sm font-sans">{cert.validity}</span>
                      </div>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
