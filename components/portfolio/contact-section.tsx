"use client"

import { motion } from "framer-motion"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Mail, Phone, Linkedin, MapPin, ArrowUpRight } from "lucide-react"

export function ContactSection() {
  const { ref, isInView } = useScrollAnimation<HTMLElement>()

  const contactLinks = [
    {
      icon: Mail,
      label: "Email",
      value: "naiteekjasani6@gmail.com",
      href: "mailto:naiteekjasani6@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+971 563747998",
      href: "tel:+971563747998",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "naiteek-jasani",
      href: "https://www.linkedin.com/in/naiteek-jasani-b839941a3/",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Marina, Dubai",
      href: "#",
    },
  ]

  return (
    <section ref={ref} id="contact" className="py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-gold tracking-[0.3em] uppercase text-sm font-medium">Connect</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mt-4 mb-6">
              Let&apos;s Work <span className="text-gold">Together</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-sans">
              I&apos;m always open to discussing new opportunities, data-driven projects, 
              or potential collaborations. Feel free to reach out!
            </p>
          </motion.div>

          {/* Contact grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            {contactLinks.map((contact, index) => (
              <motion.a
                key={contact.label}
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -4 }}
                className="group p-4 md:p-6 bg-card border border-border hover:border-gold transition-all duration-500"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 md:gap-4 min-w-0">
                    <div className="p-2 md:p-3 bg-gold/10 text-gold group-hover:bg-gold group-hover:text-primary-foreground transition-all duration-300 shrink-0">
                      <contact.icon className="w-4 h-4 md:w-5 md:h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5 md:mb-1 font-sans">
                        {contact.label}
                      </p>
                      <p className="text-foreground font-medium font-sans text-xs md:text-sm truncate">{contact.value}</p>
                    </div>
                  </div>
                  {contact.href !== "#" && (
                    <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 text-gold opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1 group-hover:-translate-y-1 shrink-0" />
                  )}
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
