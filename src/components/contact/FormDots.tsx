"use client"

import * as React from "react"
import * as SeparatorPrimitive from "@radix-ui/react-separator"
import { cn } from "@/lib/utils"

export interface FormDotsProps {
  className?: string
}

export function FormDots({ className }: FormDotsProps) {
  return (
    <SeparatorPrimitive.Root
      decorative
      orientation="horizontal"
      className={cn(
        "my-5 h-px w-full border-b border-dashed border-border/80 bg-transparent",
        className
      )}
    />
  )
}
