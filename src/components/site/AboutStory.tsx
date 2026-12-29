// Présente la mission et l’identité de l’agence.
interface AboutStoryProps {
  eyebrow: string
  heading: string
  description: string
}

export function AboutStory({
  eyebrow,
  heading,
  description,
}: AboutStoryProps) {
  return (
    <section className="px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          {eyebrow}
        </p>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl lg:text-6xl">
          {heading}
        </h1>
        <p className="mx-auto mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {description}
        </p>
      </div>
    </section>
  )
}

