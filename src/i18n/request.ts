import { hasLocale } from "next-intl"
import { getRequestConfig } from "next-intl/server"
import { notFound } from "next/navigation"
import { routing } from "@/i18n/routing"
import { MessagesSchema } from "@/data/schema"

export default getRequestConfig(async ({ requestLocale }) => {
  const requestedLocale = await requestLocale
  if (!requestedLocale || !hasLocale(routing.locales, requestedLocale)) {
    notFound()
  }

  const messages =
    requestedLocale === "fr"
      ? (await import("@/data/messages/fr.json")).default
      : (await import("@/data/messages/en.json")).default

  return {
    locale: requestedLocale,
    messages: MessagesSchema.parse(messages),
  }
})
