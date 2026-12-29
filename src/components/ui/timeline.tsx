"use client";

// Composant de chronologie / étapes réutilisable pour illustrer le parcours client.
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const timelineVariants = cva("group/timeline flex", {
  variants: {
    orientation: {
      horizontal: "w-full flex-row",
      vertical: "flex-col",
    },
  },
  defaultVariants: {
    orientation: "vertical",
  },
});

const timelineIndicatorVariants = cva(
  "absolute flex items-center justify-center rounded-full border-2 transition-all duration-200 size-6",
  {
    variants: {
      state: {
        pending:
          "border-border/80 bg-muted shadow-[0_1px_2px_0_oklch(0.18_0_0_/_0.08)]",
        current:
          "border-primary bg-primary/5 outline-2 outline-primary/20 outline-offset-2 shadow-[0_1px_2px_0_oklch(0.18_0_0_/_0.08)]",
        completed:
          "border-primary bg-primary text-primary-foreground shadow-[0_1px_2px_0_oklch(0.18_0_0_/_0.08)]",
      },
    },
    defaultVariants: {
      state: "pending",
    },
  },
);

const timelineSeparatorVariants = cva(
  "absolute bg-border transition-all duration-200 group-last/timeline-item:hidden",
  {
    variants: {
      orientation: {
        horizontal: "h-0.5 w-[calc(100%-2rem)] -top-6 left-7 -translate-y-1/2",
        vertical: "w-0.5 h-[calc(100%-2rem)] -left-6 top-7 -translate-x-1/2",
      },
      state: {
        pending: "bg-border",
        completed: "bg-primary/40",
      },
    },
    defaultVariants: {
      orientation: "vertical",
      state: "pending",
    },
  },
);

type TimelineContextValue = {
  activeStep: number;
  setActiveStep: (step: number) => void;
  orientation: "horizontal" | "vertical";
};

const TimelineContext = React.createContext<TimelineContextValue | undefined>(
  undefined,
);

const TimelineItemContext = React.createContext<{ step: number } | undefined>(
  undefined,
);

const useTimeline = () => {
  const context = React.useContext(TimelineContext);
  if (!context) {
    throw new Error("useTimeline must be used within a Timeline");
  }
  return context;
};

type RenderFunction<T> = (
  props: T,
  ref: React.Ref<HTMLElement>,
) => React.ReactElement | null;

interface TimelineProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof timelineVariants> {
  defaultValue?: number;
  value?: number;
  onValueChange?: (value: number) => void;
}

function Timeline({
  defaultValue = 1,
  value,
  onValueChange,
  orientation = "vertical",
  className,
  children,
  ...props
}: TimelineProps) {
  const [activeStep, setInternalStep] = React.useState(defaultValue);

  const setActiveStep = React.useCallback(
    (step: number) => {
      if (value === undefined) {
        setInternalStep(step);
      }
      onValueChange?.(step);
    },
    [value, onValueChange],
  );

  const currentStep = value ?? activeStep;

  return (
    <TimelineContext.Provider
      value={{
        activeStep: currentStep,
        setActiveStep,
        orientation: orientation || "vertical",
      }}
    >
      <div
        {...props}
        className={cn(
          timelineVariants({ orientation: orientation || "vertical" }),
          className,
        )}
        data-orientation={orientation}
        data-slot="timeline"
      >
        {children}
      </div>
    </TimelineContext.Provider>
  );
}

type TimelineContentProps = React.HTMLAttributes<HTMLDivElement>;

function TimelineContent({ className, ...props }: TimelineContentProps) {
  return (
    <div
      {...props}
      className={cn("text-muted-foreground text-sm leading-relaxed", className)}
      data-slot="timeline-content"
    />
  );
}

type TimelineDateProps = React.HTMLAttributes<HTMLTimeElement>;

function TimelineDate({ className, ...props }: TimelineDateProps) {
  return (
    <time
      {...props}
      className={cn(
        "text-muted-foreground mb-1 block text-xs font-medium tabular-nums",
        className,
      )}
      data-slot="timeline-date"
    />
  );
}

type TimelineHeaderProps = React.HTMLAttributes<HTMLDivElement>;

function TimelineHeader({ className, ...props }: TimelineHeaderProps) {
  return (
    <div {...props} className={cn(className)} data-slot="timeline-header" />
  );
}

type TimelineIndicatorProps = React.HTMLAttributes<HTMLDivElement>;

function TimelineIndicator({
  className,
  children,
  ...props
}: TimelineIndicatorProps) {
  const { orientation, activeStep } = useTimeline();
  const currentItem = React.useContext(TimelineItemContext);

  const state = currentItem
    ? currentItem.step < activeStep
      ? "completed"
      : currentItem.step === activeStep
        ? "current"
        : "pending"
    : "pending";

  return (
    <div
      {...props}
      className={cn(
        timelineIndicatorVariants({ state }),
        (orientation || "vertical") === "horizontal"
          ? "-top-6 left-0 -translate-y-1/2"
          : "top-0 -left-6 -translate-x-1/2",
        className,
      )}
      aria-hidden="true"
      data-slot="timeline-indicator"
      data-state={state}
    >
      {children}
    </div>
  );
}

interface TimelineItemProps extends React.HTMLAttributes<HTMLDivElement> {
  step: number;
}

function TimelineItem({
  step,
  className,
  ...props
}: TimelineItemProps) {
  const { activeStep, orientation } = useTimeline();
  const isCompleted = step <= activeStep;
  const isCurrent = step === activeStep;

  return (
    <TimelineItemContext.Provider value={{ step }}>
      <div
        {...props}
        className={cn(
          "group/timeline-item relative flex flex-1 flex-col gap-2",
          orientation === "horizontal"
            ? "mt-8 not-last:pe-8"
            : "ms-8 not-last:pb-16",
          className,
        )}
        data-completed={isCompleted || undefined}
        data-current={isCurrent || undefined}
        data-slot="timeline-item"
      />
    </TimelineItemContext.Provider>
  );
}

type TimelineSeparatorProps = React.HTMLAttributes<HTMLDivElement>;

function TimelineSeparator({ className, ...props }: TimelineSeparatorProps) {
  const { orientation, activeStep } = useTimeline();
  const currentItem = React.useContext(TimelineItemContext);

  const isCompleted = currentItem ? currentItem.step < activeStep : false;
  const state = isCompleted ? "completed" : "pending";

  return (
    <div
      {...props}
      className={cn(
        timelineSeparatorVariants({
          orientation: orientation || "vertical",
          state,
        }),
        className,
      )}
      aria-hidden="true"
      data-slot="timeline-separator"
      data-state={state}
    />
  );
}

type TimelineTitleProps = React.HTMLAttributes<HTMLHeadingElement>;

function TimelineTitle({ className, ...props }: TimelineTitleProps) {
  return (
    <h3
      {...props}
      className={cn("text-sm font-semibold leading-none", className)}
      data-slot="timeline-title"
    />
  );
}

export {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
};

export default Timeline;