"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { ChevronLeft, ChevronRight, BarChart3, Brain, X } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    id: "bank-churn",
    title: "Bank Customer Churn & Credit Score Analysis",
    subtitle: "Advanced Business Statistics · Power BI + SPSS",
    description: "Analysed a dataset of 10,000 bank customers to uncover the key drivers of customer churn and credit score variation. Built an interactive Power BI dashboard and ran statistical tests (Chi-square, Independent T-Test, One-Way ANOVA, Multiple Linear Regression) in SPSS.",
    icon: BarChart3,
    stats: [
      { value: "32.4%", label: "Germany churn rate (2× higher than France & Spain)" },
      { value: "43.1%", label: "Churn rate among customers aged 40–59" },
      { value: "p < 0.001", label: "Geography & Age significantly predict churn" },
      { value: "#1 Risk", label: "Single-product customers most likely to leave" },
    ],
    tools: ["Microsoft PowerBI", "Excel", "SPSS"],
    images: [
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-It9M162SoFemaWgx9or3E1GWLHBvAt.png",
        alt: "Power BI Dashboard – Customer Churn Overview with KPI cards, churn by age group, geography, gender, and credit health",
        label: "Dashboard 1 — Overview & Churn Analysis",
      },
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-HfZMDjh0ss3TQQp7Behfprhsj6fcby.png",
        alt: "Power BI Dashboard – Churn distribution by age, tenure impact on credit health, product usage, and account balance",
        label: "Dashboard 2 — Deep-Dive: Products, Tenure & Balance",
      },
    ],
  },
  {
    id: "zing-prediction",
    title: "Zing Customer Prediction",
    subtitle: "Applied AI & Predictive Analytics · Dataiku",
    description: "Built a full learning pipeline in Dataiku to predict customer loan default risk for Zing, a financial services firm. Starting from a 600-customer dataset, the project covered end-to-end data preparation, feature engineering, model training, and deployment — culminating in a Logistic Regression model with an AUC of 0.863. Additional clustering analysis was proposed to segment high-value customers for targeted marketing.",
    icon: Brain,
    stats: [
      { value: "0.863", label: "AUC - Accuracy using only 9 out of 17 features" },
      { value: "3", label: "New features engineered - TAG, Packback Status, RFM Category" },
      { value: "Strong", label: "RFM Score - It was a strong default indicator" },
      { value: "2", label: "Models built — Logistic Regression & Decision Tree" },
    ],
    tools: ["Dataiku", "Excel", "Python", "SQL", "Predictive Analytics"],
    images: [
      {
        src: "/images/zing-flow.png",
        alt: "Dataiku machine learning workflow showing data preparation, feature engineering, model training, and deployment pipeline",
        label: "Workflow — Data Pipeline & Feature Engineering",
      },
      {
        src: "/images/zing-model.png",
        alt: "Model performance dashboard showing Logistic Regression metrics, feature importance, and training/test statistics",
        label: "Model — Logistic Regression Performance (AUC: 0.863)",
      },
    ],
  },
]

export function ProjectsSection() {
  const { ref, isInView } = useScrollAnimation<HTMLElement>()
  const [activeProject, setActiveProject] = useState(0)
  const [activeImage, setActiveImage] = useState(0)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const currentProject = projects[activeProject]
  const currentImages = currentProject.images

  const prevImage = () =>
    setActiveImage((prev) => (prev - 1 + currentImages.length) % currentImages.length)
  const nextImage = () =>
    setActiveImage((prev) => (prev + 1) % currentImages.length)

  return (
    <section ref={ref} id="projects" className="py-32 relative overflow-hidden">
      {/* Side accent line */}
      <div className="absolute right-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-gold/30 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-gold tracking-[0.3em] uppercase text-sm font-medium">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4">
            Projects
          </h2>
          <p className="text-muted-foreground italic font-serif text-lg mt-3">
            where data tells the story
          </p>
        </motion.div>

        {/* Project tabs - Mobile and Desktop */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap gap-2 md:gap-4 justify-center mb-8 md:mb-12"
        >
          {projects.map((project, index) => (
            <button
              key={project.id}
              onClick={() => {
                setActiveProject(index)
                setActiveImage(0)
              }}
              className={`px-4 md:px-6 py-2 md:py-3 font-sans text-xs md:text-sm font-medium transition-all duration-300 border ${
                activeProject === index
                  ? "bg-gold text-primary-foreground border-gold"
                  : "border-border text-muted-foreground hover:border-gold hover:text-gold"
              }`}
            >
              {project.id === "bank-churn" ? "Bank Churn" : "Zing Prediction"}
            </button>
          ))}
        </motion.div>

        {/* Project card */}
        <motion.div
          key={currentProject.id}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="group bg-card border border-border hover:border-gold/40 transition-all duration-500 overflow-hidden"
        >
          {/* Card header */}
          <div className="p-4 md:p-8 lg:p-10 border-b border-border">
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3 md:gap-5">
                <div className="p-2 md:p-4 bg-gold/10 text-gold group-hover:bg-gold group-hover:text-primary-foreground transition-all duration-300 shrink-0">
                  <currentProject.icon className="w-5 h-5 md:w-7 md:h-7" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg md:text-2xl lg:text-3xl font-serif font-bold text-foreground">
                    {currentProject.title}
                  </h3>
                  <p className="text-gold font-medium font-sans text-xs md:text-sm mt-2">
                    {currentProject.subtitle}
                  </p>
                  <p className="text-muted-foreground font-sans text-xs md:text-sm leading-relaxed mt-2 md:mt-3">
                    {currentProject.description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-4 md:p-8 lg:p-10 grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left — Stats + Tools */}
            <div className="space-y-8 lg:space-y-10">
              {/* Key findings */}
              <div>
                <h4 className="text-xs uppercase tracking-[0.25em] text-gold font-sans mb-4 md:mb-5">
                  Key Findings
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {currentProject.stats.map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
                      whileHover={{ scale: 1.03, borderColor: "rgba(232,197,71,0.6)" }}
                      className="p-2 md:p-4 bg-background border border-border transition-colors duration-300"
                    >
                      <p className="text-gold font-serif font-bold text-sm md:text-xl leading-tight">{stat.value}</p>
                      <p className="text-muted-foreground font-sans text-xs mt-1.5 leading-snug">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Tools */}
              <div>
                <h4 className="text-xs uppercase tracking-[0.25em] text-gold font-sans mb-3 md:mb-4">
                  Tools Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {currentProject.tools.map((tool, i) => (
                    <motion.span
                      key={tool}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.7 + i * 0.05 }}
                      className="text-xs px-2 md:px-3 py-1 md:py-1.5 bg-gold/10 text-gold border border-gold/20 hover:bg-gold/20 transition-colors font-sans"
                    >
                      {tool}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — Dashboard/Project image carousel */}
            <div>
              <h4 className="text-xs uppercase tracking-[0.25em] text-gold font-sans mb-4 md:mb-5">
                {currentProject.id === "bank-churn" ? "Power BI Dashboards" : "Project Workflow & Results"}
              </h4>

              <div className="relative group/carousel">
                {/* Image container */}
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="relative w-full overflow-hidden border border-gold/30 bg-background aspect-[16/9] hover:border-gold transition-colors duration-300 cursor-pointer"
                  aria-label="Open image in fullscreen"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeImage}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -30 }}
                      transition={{ duration: 0.35 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={currentImages[activeImage].src}
                        alt={currentImages[activeImage].alt}
                        fill
                        className="object-cover object-left-top"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </button>

                {/* Controls */}
                <div className="flex items-center justify-between mt-3 md:mt-4">
                  <button
                    onClick={prevImage}
                    aria-label="Previous image"
                    className="p-1 md:p-2 border border-border hover:border-gold hover:text-gold transition-all duration-300"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  {/* Label */}
                  <p className="text-xs text-muted-foreground font-sans text-center px-2 flex-1">
                    {currentImages[activeImage].label}
                  </p>

                  <button
                    onClick={nextImage}
                    aria-label="Next image"
                    className="p-1 md:p-2 border border-border hover:border-gold hover:text-gold transition-all duration-300"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Dot indicators */}
                <div className="flex justify-center gap-2 mt-2 md:mt-3">
                  {currentImages.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      aria-label={`View image ${i + 1}`}
                      className={`w-6 h-0.5 transition-all duration-300 ${
                        i === activeImage ? "bg-gold" : "bg-border hover:bg-gold/40"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Modal for fullscreen image view on mobile */}
        <AnimatePresence>
          {isModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl bg-background"
              >
                {/* Close button */}
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="absolute top-4 right-4 z-10 p-2 hover:text-gold transition-colors"
                  aria-label="Close"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* Image carousel */}
                <div className="relative w-full aspect-[16/9] lg:aspect-auto lg:h-[80vh]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeImage}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ duration: 0.4 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={currentImages[activeImage].src}
                        alt={currentImages[activeImage].alt}
                        fill
                        className="object-contain"
                        sizes="100vw"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Navigation controls */}
                <div className="absolute inset-0 flex items-center justify-between px-4 pointer-events-none">
                  <button
                    onClick={prevImage}
                    className="p-2 bg-gold/20 hover:bg-gold/40 text-gold transition-all pointer-events-auto"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="p-2 bg-gold/20 hover:bg-gold/40 text-gold transition-all pointer-events-auto"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>

                {/* Slide indicators */}
                <div className="flex justify-center gap-3 mt-4 pb-4">
                  {currentImages.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`w-8 h-1 transition-all ${
                        i === activeImage ? "bg-gold" : "bg-gold/30 hover:bg-gold/50"
                      }`}
                      aria-label={`View image ${i + 1}`}
                    />
                  ))}
                </div>

                {/* Image label */}
                <p className="text-center text-xs md:text-sm text-muted-foreground pb-4 font-sans">
                  {currentImages[activeImage].label}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
