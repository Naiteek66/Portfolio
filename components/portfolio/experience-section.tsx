"use client"

import { motion } from "framer-motion"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Briefcase, TrendingUp, BarChart3, ShoppingCart } from "lucide-react"

export function ExperienceSection() {
  const { ref, isInView } = useScrollAnimation<HTMLElement>()

  const experiences = [
    {
      title: "Assistant Manager - Quick Commerce",
      company: "Jeebly",
      location: "Abu Dhabi, UAE",
      period: "September 2026 - Present",
      icon: ShoppingCart,
      highlights: [
        "Lead a cluster of 4 Abu Dhabi quick commerce stores, each fulfilling 500-2,000 orders per day, managing store teams and owning daily fulfillment performance across inbound, outbound, and inventory accuracy.",
        "Plan and deploy associate manpower across stores based on order volume, including peak-season surges, and resolve OTR and UTR callouts in real time to protect delivery SLAs.",
        "Run root-cause analysis on store-level issues that drive daily performance gaps, and lead corrective actions with store teams to stay within the 2% daily threshold without breaching SLAs.",
        "Enforce inbound and outbound SOP compliance across all four stores to keep inventory accurate and prevent stockouts, cancellations, and dispatch delays.",
      ],
      tags: ["Quick Commerce", "Last-Mile Delivery", "SLA Management", "Inventory Management", "Team Leadership"],
    },
    {
      title: "AI Business Consultant",
      company: "Techies Infotech",
      location: "Dubai, UAE",
      period: "June 2026 - September 2026",
      icon: Briefcase,
      highlights: [
        "Delivered consulting diagnostics for 8 eCommerce clients, identifying core growth constraints and building prioritised action roadmaps across UX, marketing, operations, and AI-led technology workstreams.",
        "Advised clients on AI solutions for business operations including dynamic pricing, inventory automation, and conversational commerce, translating technical capabilities into actionable adoption strategies.",
        "Assessed business viability and growth potential for client ventures by structuring market opportunity, competitive positioning, and operational readiness into investor-grade strategic documents, directly supporting leadership decisions on partnerships and market expansion.",
      ],
      tags: ["AI Strategy", "Business Consulting", "eCommerce", "Market Analysis", "AI Adoption"],
    },
    {
      title: "International Trader",
      company: "Rising Capital Group",
      location: "Gujarat, India",
      period: "May 2024 - December 2024",
      icon: TrendingUp,
      highlights: [
        "Grew client trading portfolio by 23% over 6 months through strategic intraday trade executions",
        "Combined technical indicators with supply and demand zones for data-driven trading decisions",
        "Produced comprehensive trading documentation including pre/post-market and weekly outlook reports",
        "Implemented strict risk management with 1:2.5 risk-to-reward ratio targeting 5-6% monthly returns",
      ],
      tags: ["Excel", "Portfolio & Risk Management", "Research & Market Analysis", "Financial Reporting"],
    },
    {
      title: "Business Analyst",
      company: "Green Turtle Gaming Technologies",
      location: "Hyderabad, India",
      period: "June 2023 - April 2024",
      icon: BarChart3,
      highlights: [
        "Managed product development lifecycle, supervising 2 monthly Jira cycles and daily scrums",
        "Created PRDs and wireframes to coordinate cross-functionally with development teams",
        "Conducted market research suggesting 2 new features that boosted daily users by 14%",
        "Built Power BI dashboards to monitor marketing ROI and subscription performance",
        "Analyzed restaurant project data resulting in 9% increase in average bill rate",
      ],
      tags: ["SQL", "Python & Excel", "Agile & JIRA", "Data Analysis", "Product Management"],
    },
    {
      title: "Business Analyst",
      company: "Wizzy.ai",
      location: "Ahmedabad, India",
      period: "Jan 2023 - June 2023",
      icon: ShoppingCart,
      highlights: [
        "Drove end-to-end client acquisition, prospected and reached out to new clients, delivered product demos, guided onboarding of eCommerce stores on Shopify & WooCommerce, and converted 5 clients from cold outreach to paid subscriptions",
        "Increased monthly customer visits by approximately 5% and boosted revenue for multiple clients",
        "Analyzed marketing and website data for eCommerce stores to design automated trending products feature",
        "Proposed new pricing strategy achieving 60% client conversion rate post-trial period",
      ],
      tags: ["Data Analysis", "Business Development", "Client Onboarding", "Pricing Strategy", "Shopify & WooCommerce"],
    },
  ]

  return (
    <section ref={ref} id="experience" className="py-16 md:py-32 relative">
      {/* Background accent */}
      <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-gold/30 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-gold tracking-[0.3em] uppercase text-sm font-medium">Career</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4">
            Professional <span className="text-gold">Experience</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line - centered on desktop */}
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-border lg:-translate-x-px" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative mb-12 last:mb-0 ${
                index % 2 === 0 ? "lg:pr-[calc(50%+2rem)]" : "lg:pl-[calc(50%+2rem)]"
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 lg:left-1/2 -translate-x-1/2 w-3 h-3 lg:w-4 lg:h-4 bg-gold rounded-full border-2 lg:border-4 border-background z-10">
                <div className="absolute inset-0 bg-gold rounded-full animate-ping opacity-20" />
              </div>

              {/* Content */}
              <div className={`ml-10 lg:ml-0 ${index % 2 === 0 ? "lg:text-right lg:pr-8" : "lg:pl-8"}`}>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.3 }}
                  className="group p-4 lg:p-6 bg-card border border-border hover:border-gold/50 transition-all duration-500"
                >
                  {/* Header */}
                  <div className={`flex items-start gap-3 mb-4 ${index % 2 === 0 ? "lg:flex-row-reverse" : ""}`}>
                    <div className="p-2 lg:p-3 bg-gold/10 text-gold group-hover:bg-gold group-hover:text-primary-foreground transition-all duration-300 shrink-0">
                      <exp.icon className="w-5 h-5 lg:w-6 lg:h-6" />
                    </div>
                    <div className={index % 2 === 0 ? "lg:text-right" : ""}>
                      <h3 className="text-base lg:text-xl font-serif font-semibold text-foreground">{exp.title}</h3>
                      <p className="text-gold font-medium font-sans text-sm">{exp.company}</p>
                      <p className="text-xs lg:text-sm text-muted-foreground font-sans">{exp.location}</p>
                      <p className="text-xs text-gold/70 mt-1 font-sans">{exp.period}</p>
                    </div>
                  </div>

                  {/* Highlights - Bullet points */}
                  <ul className={`space-y-2.5 md:space-y-3 mb-4 ${index % 2 === 0 ? "lg:text-right" : ""}`}>
                    {exp.highlights.map((highlight, hIndex) => (
                      <motion.li
                        key={hIndex}
                        initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.4, delay: index * 0.2 + hIndex * 0.1 }}
                        className={`text-muted-foreground text-xs md:text-sm leading-relaxed md:leading-relaxed font-sans flex gap-2 md:gap-3 ${index % 2 === 0 ? "lg:flex-row-reverse" : ""}`}
                      >
                        <span className="text-gold mt-1 md:mt-0.5 shrink-0 flex-none">•</span>
                        <span className="flex-1">{highlight}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className={`flex flex-wrap gap-1.5 ${index % 2 === 0 ? "lg:justify-end" : ""}`}>
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 bg-gold/10 text-gold border border-gold/20 hover:bg-gold/20 transition-colors font-sans"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
