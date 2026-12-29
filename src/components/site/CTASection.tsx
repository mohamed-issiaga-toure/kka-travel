// Section d'appel à l'action finale adaptée à l'identité visuelle, à la navigation localisée et aux données externes.
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Link } from "@/i18n/navigation"
import { cn } from "@/lib/utils"

export interface CTAAction {
  text: string
  href: string
  variant?: "default" | "outline" | "secondary"
}

export interface CTAProps {
  badge?: {
    text: string
  }
  title: string
  description?: string
  action: CTAAction
  withGlow?: boolean
  className?: string
}

export function CTASection({
  badge,
  title,
  description,
  action,
  withGlow = true,
  className,
}: CTAProps) {
  return (
    <section className={cn("w-full overflow-x-hidden px-4 py-12 sm:px-6 sm:py-16 lg:py-20", className)}>
      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-5 overflow-hidden rounded-3xl border border-border bg-card px-6 py-12 text-center shadow-sm sm:gap-6 sm:px-10 sm:py-16 lg:py-20">
        {/* Lueur douce aux couleurs du thème */}
        {withGlow && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-linear-to-b from-primary/15 via-primary/5 to-transparent blur-2xl"
          />
        )}

        {/* Badge */}
        {badge && (
          <div className="relative z-10">
            <Badge
              variant="outline"
              className="rounded-full border-primary/30 bg-primary/5 px-3.5 py-1 text-xs font-semibold text-primary"
            >
              {badge.text}
            </Badge>
          </div>
        )}

        {/* Titre */}
        <h2
          className="relative z-10 max-w-2xl text-balance font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
        >
          {title}
        </h2>

        {/* Description */}
        {description && (
          <p className="relative z-10 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        )}

        {/* Bouton d'action */}
        <div className="relative z-10 mt-2">
          <Button
            asChild
            size="lg"
            variant={action.variant ?? "default"}
            className="gap-2 rounded-xl px-6 font-semibold shadow-sm"
          >
            <Link href={action.href}>
              <span>{action.text}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}