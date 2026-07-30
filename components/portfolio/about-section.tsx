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
              <span className="text-gold">Turning Data into Decisions:</span>
              <br />
              AI Business Consultant & Strategist
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-muted-foreground text-sm md:text-base leading-relaxed mb-6 font-sans"
            >
              I help businesses by using AI to see their data differently and act on it faster. My core work sits at the intersection of business consulting and applied AI: using different sets of AI tools alongside market research and data analysis to evaluate existing strategies, surface where they&apos;re underperforming, and shape new approaches that move the numbers that matter.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-muted-foreground text-sm md:text-base leading-relaxed font-sans"
            >
              In practice, that&apos;s meant building AI-driven analytical reports for eCommerce clients that go beyond dashboards into actual recommendations, where a pricing strategy needs rethinking, where a customer segment is being underserved, where a process can be automated. I combine that with hands-on Power BI and SQL work to make sure the analysis holds up on both the strategic and technical sides.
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
