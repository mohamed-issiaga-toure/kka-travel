"use client"

// Bouton de contact WhatsApp alimenté par les coordonnées du site.
import { MessageCircle } from "lucide-react"

interface WhatsAppButtonProps {
  phone: string
  label: string
}

export function WhatsAppButton({ phone, label }: WhatsAppButtonProps) {
  const cleanPhone = phone.replace(/\D/g, "")
  return (
    <a
      href={`https://wa.me/${cleanPhone}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-primary p-4 text-primary-foreground shadow-lg transition-all hover:scale-105 hover:bg-primary/90"
    >
      <MessageCircle className="size-6 text-primary-foreground" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg border border-border bg-popover px-3 py-1.5 text-xs font-medium text-popover-foreground opacity-0 shadow-md backdrop-blur-sm transition-opacity group-hover:opacity-100 sm:block">
        {label}
      </span>
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-primary opacity-20" />
    </a>
  )
}
