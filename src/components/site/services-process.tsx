"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import {
  CheckCircle2,
  FileCheck2,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
  iconKey: "brief" | "quote" | "departure";
}

export interface ServicesProcessProps {
  badge?: string;
  title: string;
  subtitle: string;
  steps: ProcessStepItem[];
  className?: string;
}

// Mapping centralisé des icônes pour rester compatible avec la sérialisation Server -> Client
const STEP_ICONS: Record<ProcessStepItem["iconKey"], LucideIcon> = {
  brief: MessageSquare,
  quote: FileCheck2,
  departure: CheckCircle2,
};

// Orchestration séquentielle des étapes (rythme timeline animée)
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

const stepVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 120, damping: 16 },
  },
};

export function ServicesProcess({
  badge,
  title,
  subtitle,
  steps,
  className,
}: ServicesProcessProps) {
  return (
    <section
      id="services-process"
      className={cn(
        "relative overflow-x-clip border-y border-blue-900/15 bg-blue-50/40 py-20 md:py-24 dark:border-border/60 dark:bg-muted/30",
        className
      )}
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          {badge && (
            <span className="inline-block rounded-full border border-blue-900/20 bg-blue-950/5 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-blue-950 shadow-sm dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
              {badge}
            </span>
          )}
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-blue-950 md:text-4xl dark:text-foreground">
            {title}
          </h2>
          <p className="mt-3 text-base text-blue-900/80 dark:text-muted-foreground">{subtitle}</p>
        </div>

        <div className="relative">
          {/* Ligne de progression horizontale visible uniquement sur desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-14 right-12 left-12 hidden h-px bg-gradient-to-r from-transparent via-blue-900/30 to-transparent dark:via-amber-500/40 md:block"
          />

          <motion.ol
            className="relative grid gap-8 md:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {steps.map((step) => {
              const Icon = STEP_ICONS[step.iconKey];
              return (
                <motion.li
                  key={step.number}
                  variants={stepVariants}
                  className="group relative flex flex-col rounded-2xl border border-blue-900/20 bg-white p-8 shadow-sm transition-shadow hover:border-blue-800/45 hover:shadow-md dark:border-border dark:bg-card dark:hover:border-amber-500/40"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-900/20 bg-blue-950/5 text-blue-900 transition group-hover:bg-[#0f172a] group-hover:text-white dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300 dark:group-hover:bg-amber-500 dark:group-hover:text-slate-950">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-3xl font-bold text-blue-900/20 dark:text-muted-foreground/35">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-blue-950 dark:text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-blue-900/80 dark:text-muted-foreground">
                    {step.description}
                  </p>
                </motion.li>
              );
            })}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}