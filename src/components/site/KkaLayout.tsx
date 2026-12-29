// Mise en page globale des pages localisées de KKA TRAVEL.
import siteData from "@/data/site.json"
import { SiteSchema } from "@/data/schema"
import { KkaNavbar } from "./KkaNavbar"

export function KkaLayout({ children }: { children: React.ReactNode }) {
  const site = SiteSchema.parse(siteData)
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-background text-foreground">
      <KkaNavbar site={site} />
      <main className="w-full flex-1 overflow-x-hidden">{children}</main>
    </div>
  )
}
