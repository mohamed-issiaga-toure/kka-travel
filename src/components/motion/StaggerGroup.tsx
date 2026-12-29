"use client"

import * as React from "react"
import { motion, type HTMLMotionProps } from "framer-motion"
import { staggerGroupVariants, staggerItemVariants } from "@/lib/motion"
import { cn } from "@/lib/utils"

export interface StaggerGroupProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode
  className?: string
  staggerDelay?: number
}

export function StaggerGroup({
  children,
  className,
  staggerDelay = 0.08,
  ...props
}: StaggerGroupProps) {
  return (
    <motion.div
      className={cn("w-full overflow-x-clip", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={staggerGroupVariants}
      custom={staggerDelay}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export interface StaggerItemProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode
  className?: string
}

export function StaggerItem({ children, className, ...props }: StaggerItemProps) {
  return (
    <motion.div
      className={cn("h-full w-full", className)}
      variants={staggerItemVariants}
      {...props}
    >
      {children}
    </motion.div>
  )
}
