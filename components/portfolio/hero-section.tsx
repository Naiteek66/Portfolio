"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowDown, Linkedin, Mail, Phone } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold/10 via-background to-background" />
      
      {/* Animated lines */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ duration: 2 }}
          className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold to-transparent"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold to-transparent"
        />
      </div>

      <div className="container mx-auto px-6 py-24 relative z-10">
        <div className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-20 items-center gap-8">
          {/* Photo — shown first on mobile but small, right side on desktop */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="flex justify-center lg:justify-end order-1 lg:order-2"
          >
            <div className="relative">
              {/* Gold border frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="absolute -inset-3 lg:-inset-4 border-2 border-gold/30"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="absolute -inset-6 lg:-inset-8 border border-gold/10"
              />
              {/* Constrained size: small on mobile, larger on desktop */}
              <div className="relative w-36 h-44 sm:w-44 sm:h-56 md:w-56 md:h-72 lg:w-96 lg:h-[32rem] overflow-hidden">
                <Image
                  src="/images/naiteek-photo.jpg"
                  alt="Naiteek Jasani - Business Analyst"
                  fill
                  className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gold/10 opacity-0 hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1 text-center lg:text-left"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gold font-medium tracking-[0.12em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm mb-4"
            >
              Quick Commerce Operations | Data-Driven Execution
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground mb-6 leading-tight"
            >
              <span className="text-gold">Naiteek</span>
              <br />
              <span>Jasani</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-muted-foreground text-base md:text-xl max-w-xl mb-8 leading-relaxed font-sans mx-auto lg:mx-0"
            >
              Running quick commerce stores on the ground, with the data skills to find what&apos;s slowing them down.
            </motion.p>

            {/* Contact links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap justify-center lg:justify-start gap-3"
            >
              <a
                href="#contact"
                className="flex items-center gap-2 px-4 py-2.5 bg-gold text-primary-foreground font-medium transition-all duration-300 hover:bg-gold-bright hover:scale-105 text-sm"
              >
                <Mail className="w-4 h-4" />
                <span className="font-sans">Get in Touch</span>
              </a>
              <a
                href="https://www.linkedin.com/in/naiteek-jasani-b839941a3/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 border border-gold text-gold font-medium transition-all duration-300 hover:bg-gold/10 hover:scale-105 text-sm"
              >
                <Linkedin className="w-4 h-4" />
                <span className="font-sans">LinkedIn</span>
              </a>
              <a
                href="tel:+971563747998"
                className="flex items-center gap-2 px-4 py-2.5 border border-border text-muted-foreground font-medium transition-all duration-300 hover:border-gold hover:text-gold hover:scale-105 text-sm"
              >
                <Phone className="w-4 h-4" />
                <span className="font-sans">+971 563747998</span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-gold/60"
        >
          <span className="text-xs tracking-widest uppercase font-sans">Scroll</span>
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  )
}
