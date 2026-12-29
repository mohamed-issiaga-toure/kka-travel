"use client"

// Présentation éditoriale en deux colonnes avec image et badges de destination.
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/navigation"
import { AnimatedBadge } from "@/components/ui/AnimatedBadge"
import { MOTION_TRANSITION_EASE, MOTION_DURATIONS } from "@/lib/motion"

export interface HeroHighlightItem {
  id: string
  title: string
  subtitle: string
}

export interface HeroSectionProps {
  badge: string
  title: string
  description: string
  primaryCtaLabel: string
  primaryCtaHref: string
  secondaryCtaLabel: string
  secondaryCtaHref: string
  highlights: HeroHighlightItem[]
  imageSrc?: string
}

const FLOATING_BADGES = [
  {
    id: "top",
    text: "Chine",
    color: "#0284c7",
    positionClass: "sm:top-2 sm:left-1/2 sm:-translate-x-1/2",
  },
  {
    id: "top-right",
    text: "Dubaï",
    color: "#d97706",
    positionClass: "sm:top-16 sm:right-1",
  },
  {
    id: "bottom-right",
    text: "USA",
    color: "#16a34a",
    positionClass: "sm:bottom-10 sm:right-2",
  },
]

export function HeroSection({
  badge,
  title,
  description,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  highlights = [],
  imageSrc = "/assets/images/hero/hero.png",
}: HeroSectionProps) {
  return (
    <section className="w-full overflow-x-clip px-4 pt-8 pb-12 sm:px-6 lg:pt-12 lg:pb-16">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Colonne gauche : badge, titre, description et boutons */}
          <div className="flex flex-col items-start text-left lg:col-span-6">
            <motion.div
              className="mb-4 max-w-full"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATIONS.normal, ease: MOTION_TRANSITION_EASE, delay: 0 }}
            >
              <AnimatedBadge text={badge} color="#d97706" />
            </motion.div>

            <motion.h1
              className="mb-4 text-balance font-display text-2xl font-extrabold leading-tight tracking-tight text-foreground sm:text-3xl lg:text-4xl xl:text-[2.75rem]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATIONS.normal, ease: MOTION_TRANSITION_EASE, delay: 0.08 }}
            >
              {title}
            </motion.h1>

            <motion.p
              className="mb-7 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATIONS.normal, ease: MOTION_TRANSITION_EASE, delay: 0.16 }}
            >
              {description}
            </motion.p>

            <motion.div
              className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-3.5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATIONS.normal, ease: MOTION_TRANSITION_EASE, delay: 0.24 }}
            >
              <Button asChild size="lg" className="w-full gap-2 sm:w-auto">
                <Link href={primaryCtaHref}>
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                <Link href={secondaryCtaHref}>{secondaryCtaLabel}</Link>
              </Button>
            </motion.div>
          </div>

          {/* Colonne droite : image brute + 3 badges flottants (Chine, Dubaï, USA) + blocs en dessous */}
          <motion.div
            className="flex w-full flex-col items-center lg:col-span-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_DURATIONS.slow, ease: MOTION_TRANSITION_EASE, delay: 0.15 }}
          >
            <div className="relative flex w-full flex-col items-center sm:block sm:h-[360px] lg:h-[400px]">
              <div className="relative h-[240px] w-full sm:h-full">
                <Image
                  src={imageSrc}
                  alt={title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain object-center"
                />
              </div>

              {/* 3 badges autour de l'image */}
              <div className="mt-3 flex flex-wrap justify-center gap-2 sm:mt-0 sm:block">
                {FLOATING_BADGES.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    className={`sm:absolute sm:z-10 ${item.positionClass}`}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: MOTION_DURATIONS.normal,
                      ease: MOTION_TRANSITION_EASE,
                      delay: 0.25 + idx * 0.08,
                    }}
                  >
                    <AnimatedBadge
                      text={item.text}
                      color={item.color}
                      className="border-white/15 bg-white/5 shadow-sm backdrop-blur-sm"
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            {highlights.length > 0 && (
              <motion.div
                className="mt-5 flex w-full flex-wrap items-center justify-center gap-5 border-t border-border/60 pt-4 text-center sm:gap-7"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: MOTION_DURATIONS.normal, ease: MOTION_TRANSITION_EASE, delay: 0.35 }}
              >
                {highlights.map((item, index) => (
                  <div key={item.id} className="flex items-center gap-5 sm:gap-7">
                    {index > 0 && (
                      <div className="hidden h-8 w-px bg-border sm:block" aria-hidden="true" />
                    )}
                    <div>
                      <div className="text-sm font-bold text-foreground sm:text-base">
                        {item.title}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}