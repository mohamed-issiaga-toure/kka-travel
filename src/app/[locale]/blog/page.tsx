// Page des actualités et contenus éditoriaux de l’agence.
import type { Metadata } from "next"
import { useLocale, useTranslations } from "next-intl"
import { KkaLayout } from "@/components/site/KkaLayout"
import { getBlogData } from "@/lib/queries"
import { getLocalizedMetadata } from "@/lib/localized-metadata"
import type { Locale } from "@/data/schema"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return getLocalizedMetadata(locale, "blog")
}

export default function BlogPage() {
  const locale: Locale = useLocale() === "en" ? "en" : "fr"
  const t = useTranslations("blog")
  const common = useTranslations("common")
  const posts = getBlogData()

  return (
    <KkaLayout>
      <section className="container mx-auto max-w-7xl overflow-x-hidden px-4 py-12 sm:py-16 lg:py-24">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t("eyebrow")}</p>
        <h1 className="mt-3 break-words font-display text-3xl font-extrabold sm:text-4xl lg:text-6xl">{t("heading")}</h1>
        <p className="mt-3 text-sm text-muted-foreground">{common("exampleNotice")}</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.id} className="rounded-xl border border-border p-6">
              <h2 className="font-display text-xl font-bold">{post.title[locale]}</h2>
              <p className="mt-3 text-muted-foreground">{post.excerpt[locale]}</p>
              <p className="mt-4 text-xs text-muted-foreground">{t("placeholder")}</p>
            </article>
          ))}
        </div>
      </section>
    </KkaLayout>
  )
}
