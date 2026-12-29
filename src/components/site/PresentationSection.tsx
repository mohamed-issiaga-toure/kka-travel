// Section de présentation éditoriale pilotée par données traduites et visuel local.
import Image from "next/image"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/navigation"
import { MotionSection } from "@/components/motion/MotionSection"
import { Reveal } from "@/components/motion/Reveal"
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup"

export interface PresentationServiceItem {
  id: string
  name: string
}

export interface PresentationSectionProps {
  eyebrow: string
  title: string
  description: string
  pillars?: string[]
  services?: PresentationServiceItem[]
  businessPriceLabel?: string
  ctaLabel: string
  ctaHref: string
  imageSrc: string
  imageAlt: string
}

export function PresentationSection({
  eyebrow,
  title,
  description,
  pillars = [],
  services = [],
  businessPriceLabel,
  ctaLabel,
  ctaHref,
  imageSrc,
  imageAlt,
}: PresentationSectionProps) {
  return (
    <MotionSection className="border-t border-border/60 bg-muted/20 px-4 py-14 sm:px-6 lg:py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start text-left lg:col-span-6">
            <Reveal delay={0}>
              <span className="mb-2 block text-xs font-bold tracking-widest text-primary uppercase">
                {eyebrow}
              </span>

              <h2 className="mb-4 text-balance font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                {title}
              </h2>

              <p className="mb-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {description}
              </p>
            </Reveal>

            {pillars.length > 0 && (
              <StaggerGroup className="mb-6 space-y-2.5 text-sm text-foreground/90">
                {pillars.map((pillar) => (
                  <StaggerItem key={pillar}>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      />
                      <span>{pillar}</span>
                    </li>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            )}

            {services.length > 0 && (
              <StaggerGroup className="mb-7 flex flex-wrap gap-2">
                {services.slice(0, 6).map((service) => (
                  <StaggerItem key={service.id} className="w-auto">
                    <span className="inline-block rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground/85">
                      {service.name}
                    </span>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            )}

            <Reveal delay={0.15} className="flex flex-wrap items-center gap-4">
              <Button asChild size="lg" className="gap-2">
                <Link href={ctaHref}>
                  <span>{ctaLabel}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </Button>
              {businessPriceLabel && (
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-xl border-border/80 bg-card/60 font-semibold hover:bg-card"
                >
                  <Link href="/booking">{businessPriceLabel}</Link>
                </Button>
              )}
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="relative h-[300px] w-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm sm:h-[360px] lg:h-[400px]">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </MotionSection>
  )
}