import type { MetadataRoute } from "next"
import { getSiteData } from "@/lib/queries"

export const dynamic = "force-dynamic"

export default function robots(): MetadataRoute.Robots {
  const domain = getSiteData().domain
  const baseUrl = domain === "[À FOURNIR]"
    ? null
    : new URL(domain.includes("://") ? domain : `https://${domain}`)

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/admin/"],
      },
    ],
    ...(baseUrl
      ? {
          sitemap: new URL("/sitemap.xml", baseUrl).toString(),
          host: baseUrl.host,
        }
      : {}),
  }
}
