"use client";

// Décrit les étapes de l’accompagnement proposé par l’agence.
import { CheckCircle2 } from "lucide-react";

export interface TimelineStep {
  title: string;
  description: string;
}

export interface TravelProcessTimelineProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  steps: TimelineStep[];
}

export function TravelProcess({
  eyebrow,
  title,
  subtitle,
  steps,
}: TravelProcessTimelineProps) {
  return (
    <section aria-labelledby="travel-process-title" className="bg-background px-4 py-16 text-foreground sm:px-6 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
          <h2 id="travel-process-title" className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
            {subtitle}
          </p>
        </div>

        <ol className="space-y-6">
          {steps.map((step, index) => (
            <li key={`${step.title}-${index}`} className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-primary"/>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export const TravelProcessTimeline = TravelProcess;
export default TravelProcess;

