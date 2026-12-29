"use client";

// Carte responsive présentant un axe et son offre de voyage.
import * as React from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { Plane } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export interface FlightCardProps {
  imageUrl: string;
  imageAlt: string;
  vocation: string;
  axis: string;
  flightClass: string;
  departureCode: string;
  departureCity: string;
  arrivalCode: string | null;
  arrivalCity: string;
  vocationLabel: string;
  axisLabel: string;
  flightClassLabel: string;
  ctaLabel: string;
  ctaHref: string;
  className?: string;
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      when: "beforeChildren",
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

export const FlightCard = React.forwardRef<HTMLDivElement, FlightCardProps>(
  (
    {
      imageUrl,
      imageAlt,
      vocation,
      axis,
      flightClass,
      departureCode,
      departureCity,
      arrivalCode,
      arrivalCity,
      vocationLabel,
      axisLabel,
      flightClassLabel,
      ctaLabel,
      ctaHref,
      className,
    },
    ref,
  ) => (
    <motion.div
      ref={ref}
      className={cn(
        "w-full max-w-sm overflow-hidden rounded-2xl border border-border bg-card font-sans shadow-lg",
        className,
      )}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
    >
      <div className="relative h-40">
        <Image
          alt={imageAlt}
          className="object-cover"
          fill
          sizes="(max-width: 640px) 100vw, 384px"
          src={imageUrl}
        />
      </div>

      <div className="p-6 pt-4">
        <motion.div
          className="flex items-center justify-between gap-2"
          variants={itemVariants}
        >
          <div className="text-left">
            <p className="text-3xl font-bold text-card-foreground">{departureCode}</p>
            <p className="text-xs text-muted-foreground">{departureCity}</p>
          </div>

          <div className="flex min-w-0 flex-col items-center text-center">
            <div className="flex items-center gap-2">
              <div className="h-px w-5 bg-border" />
              <Plane aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
              <div className="h-px w-5 bg-border" />
            </div>
            <p className="mt-1 text-sm font-medium text-muted-foreground">{axis}</p>
          </div>

          <div className="text-right">
            <p className="text-3xl font-bold text-card-foreground">
              {arrivalCode ?? arrivalCity}
            </p>
            {arrivalCode && (
              <p className="text-xs text-muted-foreground">{arrivalCity}</p>
            )}
          </div>
        </motion.div>

        <motion.div
          className="my-5 border-t border-dashed border-border"
          variants={itemVariants}
        />

        <motion.div
          className="flex justify-between gap-2 text-center"
          variants={itemVariants}
        >
          <InfoItem label={vocationLabel} value={vocation} />
          <InfoItem label={axisLabel} value={axis} />
          <InfoItem label={flightClassLabel} value={flightClass} />
        </motion.div>

        <motion.div className="mt-5" variants={itemVariants}>
          <Link
            className="inline-flex w-full items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            href={ctaHref}
          >
            {ctaLabel}
          </Link>
        </motion.div>
      </div>
    </motion.div>
  ),
);

FlightCard.displayName = "FlightCard";

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 flex-col items-center">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold text-card-foreground">{value}</span>
    </div>
  );
}
