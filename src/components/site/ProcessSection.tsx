"use client"

// Section processus d'accompagnement client construite sur le composant Timeline.
import { useState } from "react"
import { MotionSection } from "@/components/motion/MotionSection"
import { Reveal } from "@/components/motion/Reveal"
import {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
} from "@/components/ui/timeline"

export interface ProcessStepEntry {
  step: number
  label: string
  title: string
  description: string
}

export interface ProcessSectionProps {
  eyebrow: string
  title: string
  subtitle: string
  steps: ProcessStepEntry[]
}

export function ProcessSection({
  eyebrow,
  title,
  subtitle,
  steps,
}: ProcessSectionProps) {
  const [activeStep, setActiveStep] = useState<number>(steps[0]?.step ?? 1)

  return (
    <MotionSection className="border-t border-border/60 bg-muted/20 px-4 py-14 sm:px-6 lg:py-20">
      <div className="container mx-auto max-w-6xl">
        <Reveal className="mb-12 max-w-2xl">
          <span className="mb-2 block text-xs font-bold tracking-widest text-primary uppercase">
            {eyebrow}
          </span>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            {title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {subtitle}
          </p>
        </Reveal>

        {/* Version verticale sur mobile/tablette, horizontale sur grand écran */}
        <Reveal delay={0.1} className="hidden lg:block">
          <Timeline
            orientation="horizontal"
            value={activeStep}
            onValueChange={setActiveStep}
          >
            {steps.map((item) => (
              <TimelineItem
                key={item.step}
                step={item.step}
                onClick={() => setActiveStep(item.step)}
                className="cursor-pointer"
              >
                <TimelineSeparator />
                <TimelineIndicator>
                  <span className="text-[11px] font-bold">{item.step}</span>
                </TimelineIndicator>
                <TimelineHeader>
                  <TimelineDate>{item.label}</TimelineDate>
                  <TimelineTitle className="text-base">{item.title}</TimelineTitle>
                </TimelineHeader>
                <TimelineContent>{item.description}</TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        </Reveal>

        <Reveal delay={0.1} className="lg:hidden">
          <Timeline
            orientation="vertical"
            value={activeStep}
            onValueChange={setActiveStep}
          >
            {steps.map((item) => (
              <TimelineItem
                key={item.step}
                step={item.step}
                onClick={() => setActiveStep(item.step)}
                className="cursor-pointer"
              >
                <TimelineSeparator />
                <TimelineIndicator>
                  <span className="text-[11px] font-bold">{item.step}</span>
                </TimelineIndicator>
                <TimelineHeader>
                  <TimelineDate>{item.label}</TimelineDate>
                  <TimelineTitle className="text-base">{item.title}</TimelineTitle>
                </TimelineHeader>
                <TimelineContent>{item.description}</TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        </Reveal>
      </div>
    </MotionSection>
  )
}