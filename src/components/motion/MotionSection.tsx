"use client"

import * as React from "react"
import { motion, type HTMLMotionProps, type UseInViewOptions } from "framer-motion"
import { sectionVariants, DEFAULT_VIEWPORT } from "@/lib/motion"
import { cn } from "@/lib/utils"

export interface MotionSectionProps extends Omit<HTMLMotionProps<"section">, "children"> {
  as?: "section" | "footer" | "div" | "article" | "header"
  children: React.ReactNode
  className?: string
  id?: string
  viewport?: UseInViewOptions
  delay?: number
}

export function MotionSection({
  as = "section",
  children,
  className,
  id,
  viewport = DEFAULT_VIEWPORT,
  delay = 0,
  ...props
}: MotionSectionProps) {
  const Component = motion[as] as React.ElementType

  return (
    <Component
      id={id}
      className={cn("w-full overflow-x-clip", className)}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
            delay,
          },
        },
      }}
      {...props}
    >
      {children}
    </Component>
  )
}
