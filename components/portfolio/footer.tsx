"use client"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-8 border-t border-border bg-card">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="text-xl font-serif font-bold text-gold">Naiteek Jasani</span>
          <p className="text-xs md:text-sm text-muted-foreground font-sans">
            © {currentYear} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
