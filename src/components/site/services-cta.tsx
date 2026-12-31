"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ServicesCtaProps {
  badge?: string;
  title: string;
  subtitle: string;
  primaryButton: {
    label: string;
    href: string;
  };
  whatsappButton?: {
    label: string;
    phone: string;
  };
  className?: string;
}

export function ServicesCta({
  badge,
  title,
  subtitle,
  primaryButton,
  whatsappButton,
  className,
}: ServicesCtaProps) {
  // Nettoyage strict du numéro : wa.me exige uniquement les chiffres (sans +, espaces ni tirets)
  const sanitizedPhone = whatsappButton?.phone.replace(/\D/g, "") ?? "";
  const whatsappUrl = sanitizedPhone ? `https://wa.me/${sanitizedPhone}` : "";

  return (
    <section
      id="services-cta"
      className={cn("relative overflow-x-clip py-20 md:py-24", className)}
    >
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          className="group relative overflow-hidden rounded-3xl border border-blue-900/25 bg-gradient-to-br from-blue-50/90 via-white to-blue-50/40 px-6 py-14 text-center text-blue-950 shadow-2xl md:px-14 md:py-20 dark:border-amber-400/25 dark:bg-slate-950 dark:bg-none dark:from-slate-950 dark:via-blue-950 dark:to-slate-950 dark:text-white"
        >
          {/* Halos ambiants adaptés au thème */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-900/10 blur-3xl transition-transform duration-700 group-hover:scale-125 dark:bg-amber-500/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-24 h-64 w-64 rounded-full bg-indigo-900/10 blur-3xl dark:bg-orange-500/20"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            {badge && (
              <span className="inline-block rounded-full border border-blue-900/20 bg-blue-950/5 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-blue-950 dark:border-amber-300/30 dark:bg-amber-400/10 dark:text-amber-300">
                {badge}
              </span>
            )}

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-blue-950 md:text-4xl dark:text-amber-50">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-blue-900/80 md:text-lg dark:text-slate-300">
              {subtitle}
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href={primaryButton.href}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0f172a] px-8 py-4 text-base font-semibold text-white shadow-md transition hover:scale-105 hover:bg-blue-950 sm:w-auto dark:bg-gradient-to-r dark:from-amber-400 dark:to-orange-500 dark:text-slate-950 dark:hover:shadow-lg dark:hover:shadow-amber-500/25"
              >
                <span>{primaryButton.label}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>

              {whatsappButton && whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  // Protection contre le tabnabbing sur lien externe
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-blue-900/25 bg-white/90 px-8 py-4 text-base font-semibold text-blue-950 shadow-sm backdrop-blur-sm transition hover:scale-105 hover:bg-blue-50 sm:w-auto dark:border-amber-200/30 dark:bg-white/5 dark:text-amber-50 dark:hover:border-amber-300/60 dark:hover:bg-white/10"
                >
                  <MessageCircle
                    aria-hidden="true"
                    className="h-4 w-4 text-blue-900 dark:text-amber-300"
                  />
                  <span>{whatsappButton.label}</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}