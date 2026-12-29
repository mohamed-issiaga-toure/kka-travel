// Badge de destination stable avec pastille colorée et halo CSS.
import Link from "next/link"
import { ChevronRight } from "lucide-react"

export interface AnimatedBadgeProps {
  text?: string
  color?: string
  href?: string
  className?: string
}

function hexToRgba(hexColor: string, alpha: number): string {
  const hex = hexColor.replace("#", "")
  if (hex.length === 3) {
    const r = parseInt(hex[0] + hex[0], 16)
    const g = parseInt(hex[1] + hex[1], 16)
    const b = parseInt(hex[2] + hex[2], 16)
    return `rgba(${r}, ${g}, ${b}, ${alpha})`
  }
  if (hex.length === 6) {
    const r = parseInt(hex.substring(0, 2), 16)
    const g = parseInt(hex.substring(2, 4), 16)
    const b = parseInt(hex.substring(4, 6), 16)
    return `rgba(${r}, ${g}, ${b}, ${alpha})`
  }
  return hexColor
}

export function AnimatedBadge({
  text = "KKA TRAVEL",
  color = "#d97706",
  href,
  className = "",
}: AnimatedBadgeProps) {
  const content = (
    <div
      className={`group relative flex max-w-full items-center justify-center gap-2.5 rounded-full border border-border bg-card px-4 py-1.5 text-foreground/90 transition-colors hover:border-primary/50 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 bottom-full h-12 opacity-20"
        style={{
          background: `radial-gradient(ellipse at bottom, ${color}, transparent 70%)`,
        }}
      />

      <div
        className="relative flex h-1.5 w-1.5 shrink-0 items-center justify-center rounded-full"
        style={{ backgroundColor: hexToRgba(color, 0.4) }}
      >
        <div
          className="flex h-2.5 w-2.5 animate-ping items-center justify-center rounded-full"
          style={{ backgroundColor: color }}
        />
        <div
          className="absolute top-1/2 left-1/2 flex h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
          style={{ backgroundColor: hexToRgba(color, 0.85) }}
        />
      </div>

      <div className="h-4 w-px shrink-0 bg-border" />
      <span className="truncate text-xs font-semibold">{text}</span>
      {href && (
        <ChevronRight
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </div>
  )

  return href ? (
    <Link href={href} className="inline-block max-w-full">
      {content}
    </Link>
  ) : (
    content
  )
}