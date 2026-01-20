import { Package, Snowflake, Apple, Beef, FileText } from "lucide-react"

const services = [
  {
    icon: Package,
    title: "General Freight",
    description: "Standard dry freight transportation across state lines",
  },
  {
    icon: Snowflake,
    title: "Refrigerated Freight",
    description: "Temperature-controlled transport for perishable goods",
  },
  {
    icon: Apple,
    title: "Fresh Produce",
    description: "Safe and timely delivery of fresh fruits and vegetables",
  },
  {
    icon: Beef,
    title: "Meat",
    description: "Specialized handling for meat products with proper refrigeration",
  },
  {
    icon: FileText,
    title: "Exempt Commodities",
    description: "Transportation of exempt commodities with full compliance",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">Services</h2>
          <h3 className="text-3xl md:text-4xl font-semibold text-foreground">What We Transport</h3>
          <p className="mt-4 text-muted-foreground">Non-hazardous freight only</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="p-6 border border-border rounded-lg hover:border-primary/30 transition-colors"
            >
              <service.icon className="h-8 w-8 text-primary mb-4" />
              <h4 className="text-lg font-medium text-foreground mb-2">{service.title}</h4>
              <p className="text-sm text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
