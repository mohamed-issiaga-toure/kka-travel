"use client";

import React, { useCallback, useMemo, useState } from "react";
import { motion, type Variants } from "framer-motion";
import {
  Briefcase,
  Compass,
  FileCheck2,
  Hotel,
  MoonStar,
  Plane,
  ShieldCheck,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const THEMES = {
  navy: {
    light: "from-slate-100 via-blue-50 to-amber-50/40 text-slate-900 border-amber-300/40",
    dark: "from-slate-900 via-blue-950 to-slate-950 text-white border-amber-400/20",
  },
  amber: {
    light: "from-amber-50 via-orange-50/70 to-yellow-50/40 text-slate-900 border-amber-300/50",
    dark: "from-amber-900 via-orange-950 to-slate-950 text-white border-amber-400/20",
  },
  gold: {
    light: "from-yellow-50/80 via-amber-50/60 to-orange-50/40 text-slate-900 border-amber-300/50",
    dark: "from-yellow-900/90 via-amber-950 to-slate-950 text-white border-amber-400/20",
  },
  sapphire: {
    light: "from-blue-50 via-indigo-50/60 to-slate-100 text-slate-900 border-amber-300/40",
    dark: "from-blue-950 via-indigo-950 to-slate-950 text-white border-amber-400/20",
  },
  emerald: {
    light: "from-emerald-50 via-teal-50/60 to-slate-100 text-slate-900 border-amber-300/40",
    dark: "from-emerald-950 via-teal-950 to-slate-950 text-white border-amber-400/20",
  },
  bronze: {
    light: "from-stone-100 via-amber-50/70 to-orange-50/30 text-slate-900 border-amber-300/40",
    dark: "from-stone-900 via-amber-950/80 to-slate-950 text-white border-amber-400/20",
  },
} as const;

export type ServiceThemeType = keyof typeof THEMES;

export interface ServiceCardItem {
  id: string;
  title: string;
  description: string;
  image?: string;
  icon?: React.ReactNode;
  theme?: ServiceThemeType;
  gradient?: string;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export interface ServicesGridProps {
  services: ServiceCardItem[];
  title?: string;
  subtitle?: string;
  exploreLabel?: string;
  loadingLabel?: string;
  className?: string;
  columns?: 1 | 2 | 3 | 4;
  gap?: "sm" | "md" | "lg" | "xl";
  size?: "sm" | "md" | "lg";
  variant?: "default" | "minimal" | "premium";
  animated?: boolean;
  staggerDelay?: number;
}

interface MousePos {
  readonly x: number;
  readonly y: number;
}

// Mapping dynamique des icônes par mot-clé pour éviter de passer des composants React
// depuis un Server Component vers un Client Component.
const SERVICE_ICONS: Record<string, LucideIcon> = {
  ticketing: Plane,
  billetterie: Plane,
  visa: FileCheck2,
  hotel: Hotel,
  business: Briefcase,
  assistance: UserCheck,
  tourism: Compass,
  insurance: ShieldCheck,
  umrah: MoonStar,
  omra: MoonStar,
};

const SERVICE_THEMES: ServiceThemeType[] = [
  "navy",
  "amber",
  "sapphire",
  "gold",
  "emerald",
  "bronze",
];

export function resolveServiceIcon(id: string): React.ReactNode {
  const key = id.toLowerCase();
  const match = Object.keys(SERVICE_ICONS).find((k) => key.includes(k));
  const Icon = match ? SERVICE_ICONS[match] : Plane;
  return <Icon aria-hidden="true" className="h-7 w-7 text-blue-900 dark:text-amber-300" />;
}

export function resolveServiceTheme(index: number): ServiceThemeType {
  return SERVICE_THEMES[index % SERVICE_THEMES.length] ?? "navy";
}

const SIZES = { sm: "h-64", md: "h-80", lg: "h-96" } as const;
const VARIANTS_STYLE = {
  default: "shadow-lg hover:shadow-2xl border border-blue-900/25 ring-1 ring-blue-900/15 dark:border-amber-400/20 dark:ring-0",
  minimal: "shadow-md hover:shadow-lg border border-blue-900/20 ring-1 ring-blue-900/10 dark:border-amber-300/20 dark:ring-0",
  premium: "shadow-xl hover:shadow-2xl border border-blue-900/25 ring-1 ring-blue-900/15 dark:border-amber-400/20 dark:ring-1 dark:ring-amber-300/25",
} as const;
const GRIDS = {
  1: "grid-cols-1",
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
} as const;
const GAPS = { sm: "gap-4", md: "gap-6", lg: "gap-8", xl: "gap-10" } as const;

const containerVariants: Variants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15, duration: 0.5, ease: [0.23, 1, 0.32, 1] },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 110, damping: 14, mass: 0.7 },
  },
};

interface Card3DProps extends ServiceCardItem {
  size?: "sm" | "md" | "lg";
  variant?: "default" | "minimal" | "premium";
  exploreLabel: string;
  loadingLabel: string;
}

const Card3D = React.forwardRef<HTMLDivElement, Card3DProps>(
  (
    {
      title,
      description,
      image,
      icon,
      theme = "navy",
      gradient,
      onClick,
      size = "md",
      variant = "premium",
      disabled = false,
      loading = false,
      exploreLabel,
      loadingLabel,
    },
    ref
  ) => {
    const [mousePos, setMousePos] = useState<MousePos>({ x: 0, y: 0 });
    const [hovered, setHovered] = useState(false);
    const themeObj = THEMES[theme] || THEMES.navy;
    const finalGradient = useMemo(() => gradient || `bg-gradient-to-br ${themeObj.light} dark:${themeObj.dark}`, [gradient, themeObj]);

    // Calcul de l'inclinaison 3D désactivée sur tactile ou si non hover
    const handleMove = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        if (disabled) return;
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePos({
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 16,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * -16,
        });
      },
      [disabled]
    );

    return (
      <motion.div
        ref={ref}
        className={cn(
          "group relative w-full overflow-hidden rounded-2xl transform-gpu transition-shadow duration-500 ease-out",
          SIZES[size],
          VARIANTS_STYLE[variant],
          onClick && !disabled && !loading && "cursor-pointer",
          disabled && "cursor-not-allowed opacity-50",
          loading && "pointer-events-none"
        )}
        onMouseMove={handleMove}
        onMouseEnter={() => !disabled && setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          setMousePos({ x: 0, y: 0 });
        }}
        animate={{ rotateX: disabled ? 0 : mousePos.y, rotateY: disabled ? 0 : mousePos.x }}
        transition={{ type: "spring", stiffness: 360, damping: 32, mass: 0.8 }}
        whileTap={disabled || !onClick ? undefined : { scale: 0.98 }}
        onClick={() => !disabled && !loading && onClick?.()}
        style={{ transformStyle: "preserve-3d", perspective: "1200px" }}
        role={onClick ? "button" : "article"}
        tabIndex={onClick && !disabled ? 0 : -1}
      >
        <motion.div
          className={cn("absolute inset-0 rounded-2xl", image ? "" : finalGradient)}
          animate={{ scale: hovered ? 1.03 : 1 }}
          transition={{ duration: 0.4 }}
        >
          {image && <img src={image} alt={title} className="h-full w-full object-cover" loading="lazy" />}
        </motion.div>
        {/* Voile de lisibilité adaptatif clair / sombre */}
        <div
          className="absolute inset-0 rounded-2xl bg-gradient-to-t from-white/95 via-white/70 to-white/20 dark:from-slate-950/90 dark:via-slate-950/55 dark:to-slate-950/25"
          aria-hidden="true"
        />
        <div className="relative z-20 flex h-full flex-col justify-between p-6 text-slate-900 dark:text-white">
          <div className="flex items-start justify-between">
            {icon && (
              <motion.div
                className="flex h-13 w-13 items-center justify-center rounded-xl border border-blue-900/20 bg-blue-950/5 backdrop-blur-sm dark:border-amber-300/25 dark:bg-amber-400/10"
                animate={{ rotateZ: hovered ? 4 : 0, y: hovered ? -2 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {icon}
              </motion.div>
            )}
            <span className="mt-1 h-2.5 w-2.5 rounded-full bg-blue-900 shadow-[0_0_12px_rgba(30,58,138,0.75)] dark:bg-amber-300/80 dark:shadow-[0_0_12px_rgba(251,191,36,0.75)]" />
          </div>
          <motion.div className="space-y-3" animate={{ y: hovered ? -3 : 0 }} transition={{ duration: 0.3 }}>
            <h3 className="text-xl font-semibold tracking-tight text-blue-950 dark:text-amber-50">{title}</h3>
            <p className="line-clamp-3 text-sm leading-relaxed text-blue-900/80 dark:text-slate-200/90">{description}</p>
            {onClick && !disabled && (
              <motion.div
                className="flex items-center gap-2 text-xs font-semibold text-blue-900 dark:text-amber-300"
                animate={{ x: hovered ? 4 : 0, opacity: hovered ? 1 : 0.8 }}
                transition={{ duration: 0.25 }}
              >
                <span className="h-0.5 w-4 rounded-full bg-blue-900 dark:bg-amber-300" />
                <span>{loading ? loadingLabel : exploreLabel}</span>
              </motion.div>
            )}
          </motion.div>
        </div>
        {loading && (
          <div className="absolute inset-0 z-30 flex items-center justify-center rounded-2xl bg-white/60 backdrop-blur-sm dark:bg-slate-950/50">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-blue-900/30 border-t-blue-900 dark:border-amber-300/30 dark:border-t-amber-300" />
          </div>
        )}
      </motion.div>
    );
  }
);
Card3D.displayName = "Card3D";

export function ServicesGrid({
  services,
  title,
  subtitle,
  exploreLabel = "",
  loadingLabel = "",
  className,
  columns = 3,
  gap = "lg",
  size = "md",
  variant = "premium",
  animated = true,
  staggerDelay = 0.08,
}: ServicesGridProps) {
  const gridClass = useMemo(() => GRIDS[columns], [columns]);
  const gapClass = useMemo(() => GAPS[gap], [gap]);
  const customVariants = useMemo<Variants>(
    () => ({
      ...containerVariants,
      visible: {
        opacity: 1,
        scale: 1,
        transition: { staggerChildren: staggerDelay, delayChildren: 0.15, duration: 0.5, ease: [0.23, 1, 0.32, 1] },
      },
    }),
    [staggerDelay]
  );

  return (
    <section id="services-grid" className={cn("relative overflow-hidden bg-background py-20 md:py-24", className)}>
      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-6">
        {(title || subtitle) && (
          <div className="mb-12 max-w-2xl">
            {title && <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{title}</h2>}
            {subtitle && <p className="mt-3 text-base text-muted-foreground">{subtitle}</p>}
          </div>
        )}
        <motion.div
          className={cn("grid w-full", gridClass, gapClass)}
          variants={animated ? customVariants : undefined}
          initial={animated ? "hidden" : undefined}
          whileInView={animated ? "visible" : undefined}
          // once: true évite de rejouer le stagger à chaque scroll aller-retour
          viewport={animated ? { once: true, margin: "-60px", amount: 0.15 } : undefined}
          style={{ perspective: "1500px", transformStyle: "preserve-3d" }}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              variants={animated ? itemVariants : undefined}
              style={{ transformStyle: "preserve-3d" }}
            >
              <Card3D
                {...service}
                icon={service.icon ?? resolveServiceIcon(service.id)}
                theme={service.theme ?? resolveServiceTheme(index)}
                size={size}
                variant={variant}
                exploreLabel={exploreLabel}
                loadingLabel={loadingLabel}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}