// Section des 6 destinations phares construite avec DestinationCard et alimentée par les données.
import { DestinationCard } from "@/components/ui/destination-card"

export interface DestinationCardEntry {
  id: string
  imageUrl: string
  location: string
  flag: string
  stats: string
  href: string
  themeColor: string
  ariaLabel?: string
}

export interface FeaturedDestinationsSectionProps {
  title: string
  subtitle: string
  ctaLabel: string
  destinations: DestinationCardEntry[]
}

export function FeaturedDestinationsSection({
  title,
  subtitle,
  ctaLabel,
  destinations,
}: FeaturedDestinationsSectionProps) {
  return (
    <section className="w-full overflow-x-hidden border-t border-border/60 px-4 py-14 sm:px-6 lg:py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            {title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.slice(0, 6).map((item) => (
            <div key={item.id}>
              <DestinationCard
                imageUrl={item.imageUrl}
                location={item.location}
                flag={item.flag}
                stats={item.stats}
                href={item.href}
                themeColor={item.themeColor}
                ctaLabel={ctaLabel}
                ariaLabel={item.ariaLabel}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}