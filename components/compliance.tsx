import { Shield, FileCheck, Building, BadgeCheck } from "lucide-react"

const credentials = [
  {
    icon: FileCheck,
    title: "USDOT Compliant",
  },
  {
    icon: BadgeCheck,
    title: "MC Authority Active",
  },
  {
    icon: Building,
    title: "FMCSA Registered",
  },
  {
    icon: Shield,
    title: "Fully Insured",
  },
]

export function Compliance() {
  return (
    <section id="compliance" className="py-20 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Compliance & Safety
          </h2>
          <h3 className="text-3xl md:text-4xl font-semibold text-foreground">Operating with Integrity</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {credentials.map((credential) => (
            <div key={credential.title} className="flex flex-col items-center text-center p-6">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <credential.icon className="h-6 w-6 text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground">{credential.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
