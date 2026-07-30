"use client"

import { motion } from "framer-motion"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { MapPin, TrendingUp, FileText, Zap } from "lucide-react"

export function AboutSection() {
  const { ref, isInView } = useScrollAnimation<HTMLElement>()

  const stats = [
    { value: "23%", label: "Portfolio growth over 6 months in intraday trading at Rising Capital Group", icon: TrendingUp },
    { value: "14%", label: "User engagement increase due to new in app features at Green Turtle Gaming Technologies", icon: TrendingUp },
    { value: "60%", label: "Increase in client conversion due to new pricing strategy at Wizzy.ai", icon: TrendingUp },
  ]

  return (
    <section ref={ref} id="about" className="py-32 relative">
      {/* Background accent */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-96 bg-gradient-to-l from-gold/5 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gold tracking-[0.3em] uppercase text-sm font-medium"
            >
              About Me
            </motion.span>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl md:text-5xl font-serif font-bold mt-4 mb-8"
            >
              Turning Data into
              <br />
              <span className="text-gold">Decisions — Analyst & Strategist</span>
              <br />
              <span className="text-gold">Open to Opportunities in UAE</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-muted-foreground text-sm md:text-base leading-relaxed mb-6 font-sans"
            >
              I&apos;m a Business & Data Analyst with hands-on experience across SaaS, gaming, and financial markets — turning messy datasets into decisions that move revenue. From running agile product cycles and building Power BI dashboards to executing live trading strategies and closing clients as a Business Development Representative, I bring both the analytical depth and the commercial instinct that modern businesses need. Currently pursuing my MBA in AI & Business Analytics at Middlesex University, Dubai — and actively looking for roles in Business Analysis, Data Analytics, Market Research, and Business Development.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-muted-foreground text-sm md:text-base leading-relaxed font-sans"
            >
              My expertise spans across data analysis, business intelligence, product management, 
              and financial markets—enabling me to deliver insights that drive measurable business outcomes.
            </motion.p>

            {/* Location & Status badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col gap-3 mt-8"
            >
              <div className="flex items-center gap-2 px-3 py-2 bg-secondary text-secondary-foreground text-xs md:text-sm">
                <MapPin className="w-4 h-4 text-gold shrink-0" />
                <span className="font-sans">Marina, Dubai</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-secondary text-secondary-foreground text-xs md:text-sm">
                <FileText className="w-4 h-4 text-gold shrink-0" />
                <span className="font-sans">Driver&apos;s License: Yes</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-secondary text-secondary-foreground text-xs md:text-sm">
                <Zap className="w-4 h-4 text-gold shrink-0" />
                <span className="font-sans">Student Visa - NOC Available</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.15 }}
                className="group p-6 border border-border hover:border-gold/50 transition-all duration-500 hover:bg-gold/5"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-5xl font-serif font-bold text-gold group-hover:text-gold-bright transition-colors">
                      {stat.value}
                    </p>
                    <p className="text-muted-foreground mt-2 font-sans">{stat.label}</p>
                  </div>
                  <stat.icon className="w-8 h-8 text-gold/30 group-hover:text-gold/60 transition-colors" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
