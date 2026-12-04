"use client"

import { motion } from "framer-motion"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { 
  Database, 
  BarChart3, 
  Code, 
  Brain, 
  Users, 
  TrendingUp,
  FileSpreadsheet,
  Lightbulb
} from "lucide-react"

export function SkillsSection() {
  const { ref, isInView } = useScrollAnimation<HTMLElement>()

  const skillCategories = [
    {
      title: "Technical Skills",
      icon: Code,
      skills: [
        "SQL",
        "Python",
        "Power BI",
        "Microsoft Excel",
        "PostgreSQL",
        "ETL Processes",
        "SPSS",
        "Stata",
        "AI Prompt Engineering",
        "AI Workflow Design",
      ],
    },
    {
      title: "Analytics & Research",
      icon: BarChart3,
      skills: [
        "Quantitative Analysis",
        "Market Research",
        "Chart Technical Analysis",
        "Risk Management",
        "Data Analysis",
        "Business Intelligence",
        "Financial Reporting",
        "Pricing Strategy",
      ],
    },
    {
      title: "Product & Design",
      icon: Lightbulb,
      skills: [
        "Figma",
        "Wireframing",
        "Balsamiq",
        "PRD Creation",
        "Agile/Scrum",
        "Jira",
      ],
    },
    {
      title: "Operations",
      icon: TrendingUp,
      skills: [
        "Quick Commerce Operations",
        "Last-Mile Delivery",
        "SLA Management",
        "Inbound & Outbound Operations",
        "Inventory Management",
        "Manpower & Shift Planning",
        "Multi-Store Management",
        "Root-Cause Analysis",
        "KPI Tracking",
        "Team Leadership",
      ],
    },
    {
      title: "Soft Skills",
      icon: Users,
      skills: [
        "Critical Thinking",
        "Cross-Functional Communication",
        "Problem Solving",
        "Project Management",
        "Client Onboarding",
        "Business Development",
        "AI Adoption Roadmapping",
      ],
    },
  ]

  const tools = [
    { name: "Jira", icon: Database },
    { name: "Power BI", icon: BarChart3 },
    { name: "Excel", icon: FileSpreadsheet },
    { name: "Python", icon: Code },
    { name: "SQL", icon: Database },
    { name: "Figma", icon: Brain },
    { name: "SPSS", icon: TrendingUp },
    { name: "Stata", icon: BarChart3 },
    { name: "Dataiku", icon: Brain },
    { name: "Apollo", icon: TrendingUp },
  ]

  return (
    <section ref={ref} id="skills" className="py-16 md:py-32 bg-secondary/30 relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-40 h-40 border border-gold rotate-45" />
        <div className="absolute bottom-20 right-20 w-60 h-60 border border-gold rotate-12" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-gold tracking-[0.3em] uppercase text-sm font-medium">Expertise</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4">
            Skills & <span className="text-gold">Capabilities</span>
          </h2>
        </motion.div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 gap-5 md:gap-8 mb-12 md:mb-20">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.15 }}
              className="group p-5 md:p-8 bg-card border border-border hover:border-gold/30 transition-all duration-500"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gold/10 text-gold group-hover:bg-gold group-hover:text-primary-foreground transition-all duration-300">
                  <category.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif font-semibold">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={typeof skill === "string" ? skill : skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ 
                      duration: 0.5,
                      delay: categoryIndex * 0.15 + skillIndex * 0.08,
                    }}
                    className="group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs md:text-sm text-muted-foreground font-sans group-hover:text-gold transition-colors">
                        {typeof skill === "string" ? skill : skill.name}
                      </span>
                    </div>
                    <div className="h-0.5 bg-border group-hover:bg-gold transition-colors duration-300" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools marquee */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="text-center text-muted-foreground uppercase tracking-widest text-sm mb-8 font-sans">
            Tools & Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.8 + index * 0.05 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="flex items-center gap-2 px-5 py-3 bg-card border border-border hover:border-gold hover:bg-gold/5 transition-all duration-300 cursor-default"
              >
                <tool.icon className="w-4 h-4 text-gold" />
                <span className="text-sm font-sans">{tool.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
