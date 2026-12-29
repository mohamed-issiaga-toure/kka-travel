"use client"

// Bascule accessible entre les thèmes clair et sombre.
import { useTheme } from "next-themes"
import { SunMoon } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface ThemeToggleProps {
  toggleLabel: string
}

export function ThemeToggle({ toggleLabel }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <Button
      aria-label={toggleLabel}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      size="icon"
      title={toggleLabel}
      type="button"
      variant="outline"
    >
      <SunMoon aria-hidden="true" className="h-4 w-4" />
    </Button>
  )
}
