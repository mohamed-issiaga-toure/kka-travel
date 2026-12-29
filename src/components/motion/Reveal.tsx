"use client"

import * as React from "react"
import { motion, type HTMLMotionProps } from "framer-motion"
import { DEFAULT_TRANSITION } from "@/lib/motion"
import { cn } from "@/lib/utils"

export interface RevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode
  className?: string
  delay?: number
  yOffset?: number
}

export function Reveal({
  children,
  className,
  delay = 0,
  yOffset = 16,
  ...props
}: RevealProps) {
  return (
    <motion.div
      className={cn("w-full overflow-x-clip", className)}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        ...DEFAULT_TRANSITION,
        delay,
      }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
