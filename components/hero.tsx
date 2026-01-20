import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-truck.jpg"
          alt="Semi truck on highway"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/40" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white text-balance">
            Reliable Interstate Freight Transportation
          </h1>
          <p className="mt-6 text-lg text-slate-200 max-w-2xl text-pretty">
            Block Transportation LLC delivers dependable, on-time freight services across the nation. Professional
            operations with a commitment to safety and communication.
          </p>
          <div className="mt-10">
            <Button asChild size="lg" className="gap-2">
              <a href="#contact">
                Get in touch
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
