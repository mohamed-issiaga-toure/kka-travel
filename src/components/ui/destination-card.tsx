"use client"

// Carte destination interactive avec image plein cadre, dégradé thématique et appel à l'action localisé.
import * as React from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Link } from "@/i18n/navigation"

export interface DestinationCardProps extends React.HTMLAttributes<HTMLDivElement> {
  imageUrl: string
  location: string
  flag: string
  stats: string
  href: string
  themeColor: string // ex: "200 85% 32%"
  ctaLabel: string
  ariaLabel?: string
}

const DestinationCard = React.forwardRef<HTMLDivElement, DestinationCardProps>(
  (
    {
      className,
      imageUrl,
      location,
      flag,
      stats,
      href,
      themeColor,
      ctaLabel,
      ariaLabel,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        style={
          {
            "--theme-color": themeColor,
          } as React.CSSProperties
        }
        className={cn("group h-full w-full", className)}
        {...props}
      >
        <Link
          href={href}
          className="relative block h-full w-full overflow-hidden rounded-2xl shadow-lg transition-all duration-500 ease-in-out group-hover:scale-[1.03] group-hover:shadow-[0_0_60px_-15px_hsl(var(--theme-color)/0.6)]"
          aria-label={ariaLabel ?? location}
          style={{
            boxShadow: `0 0 40px -15px hsl(var(--theme-color) / 0.5)`,
          }}
        >
          {/* Image de fond avec zoom fluide au survol */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-110"
            style={{ backgroundImage: `url(${imageUrl})` }}
          />

          {/* Overlay dégradé sombre en bas pour garantir la lisibilité */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

          {/* Dégradé thématique */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `linear-gradient(to top, hsl(var(--theme-color) / 0.85), hsl(var(--theme-color) / 0.45) 35%, transparent 68%)`,
            }}
          />

          {/* Contenu */}
          <div className="relative flex h-full min-h-[340px] flex-col justify-end p-6 text-white sm:min-h-[380px]">
            <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              {location} <span className="ml-1 text-2xl">{flag}</span>
            </h3>
            <p className="mt-1.5 text-sm font-medium text-white/85">{stats}</p>

            {/* Bouton d'action localisé */}
            <div className="mt-6 flex items-center justify-between rounded-xl border border-white/25 bg-[hsl(var(--theme-color)/0.35)] px-4 py-3 backdrop-blur-md transition-all duration-300 group-hover:border-white/45 group-hover:bg-[hsl(var(--theme-color)/0.55)]">
              <span className="text-sm font-semibold tracking-wide">{ctaLabel}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transform transition-transform duration-300 group-hover:translate-x-1"
              />
            </div>
          </div>
        </Link>
      </div>
    )
  }
)
DestinationCard.displayName = "DestinationCard"

export { DestinationCard }