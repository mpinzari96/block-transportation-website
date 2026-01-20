import { Button } from "@/components/ui/button"

function SemiTruckIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Trailer */}
      <rect x="1" y="7" width="12" height="8" rx="1" />
      {/* Cab */}
      <path d="M13 9h4l3 3v3h-7V9z" />
      {/* Cab window */}
      <path d="M14 9v3h3" />
      {/* Trailer wheels */}
      <circle cx="4" cy="17" r="2" />
      <circle cx="10" cy="17" r="2" />
      {/* Cab wheel */}
      <circle cx="18" cy="17" r="2" />
      {/* Connection between trailer and cab */}
      <line x1="12" y1="15" x2="13" y2="15" />
    </svg>
  )
}

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <SemiTruckIcon className="h-7 w-7 text-primary" />
            <span className="font-semibold text-foreground">Block Transportation</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
            <a href="#services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Services
            </a>
            <a href="#compliance" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Compliance
            </a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </nav>
          <Button asChild size="sm">
            <a href="#contact">Get in touch</a>
          </Button>
        </div>
      </div>
    </header>
  )
}
