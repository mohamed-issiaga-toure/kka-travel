// Pied de page KKA TRAVEL avec coordonnées et navigation localisées.
import { Mail, MapPin, Phone } from "lucide-react"
import { Link } from "@/i18n/navigation"
import { MotionSection } from "@/components/motion/MotionSection"

interface LocalizedItem {
  id: string
  name: string
}

interface FooterData {
  name: string
  slogan: string
  address: string
  phones: string[]
  email: string
  businessAxes: LocalizedItem[]
  services: LocalizedItem[]
}

interface FooterLabels {
  navigation: string
  home: string
  about: string
  services: string
  booking: string
  contact: string
  businessAxes: string
  serviceList: string
  copyright: string
}

interface FooterProps {
  data: FooterData
  labels: FooterLabels
}

export function Footer({ data, labels }: FooterProps) {
  return (
    <MotionSection
      as="footer"
      className="relative isolate mt-auto overflow-hidden border-t border-border bg-background text-foreground"
    >
      <div className="pointer-events-none absolute inset-0 z-0 bg-linear-to--t from-primary/10 via-background to-background" />
      <div className="container relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-xl font-extrabold text-foreground">{data.name}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{data.slogan}</p>
            <ul className="mt-2 flex flex-col gap-2.5 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{data.address}</span>
              </li>
              {data.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-2.5 transition-colors hover:text-primary"
                  >
                    <Phone aria-hidden="true" className="size-4 shrink-0 text-primary" />
                    <span>{phone}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${data.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-primary"
                >
                  <Mail aria-hidden="true" className="size-4 shrink-0 text-primary" />
                  <span className="break-all">{data.email}</span>
                </a>
              </li>
            </ul>
          </div>

          <FooterColumn title={labels.navigation}>
            <FooterLink href="/">{labels.home}</FooterLink>
           {/*  <FooterLink href="/about">{labels.about}</FooterLink>*/}
           {/* <FooterLink href="/services">{labels.services}</FooterLink>*/}
            {/*<FooterLink href="/booking">{labels.booking}</FooterLink>*/}
            <FooterLink href="/contact">{labels.contact}</FooterLink>
          </FooterColumn>

          <FooterColumn title={labels.businessAxes}>
            {data.businessAxes.map((axis) => (
              <li key={axis.id} className="text-sm text-muted-foreground">
                {axis.name}
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title={labels.serviceList}>
            {data.services.map((service) => (
              <li key={service.id} className="text-sm text-muted-foreground">
                {service.name}
              </li>
            ))}
          </FooterColumn>
        </div>

        <div className="my-6 flex h-16 w-full items-center justify-center overflow-hidden sm:h-20 md:h-24">
          <span className="gradient-text-kka text-center font-display text-2xl font-extrabold tracking-[0.18em] opacity-40 transition-opacity hover:opacity-70 sm:text-4xl md:text-5xl">
            {data.name}
          </span>
        </div>

        <div className="border-t border-border pt-6 text-center text-xs text-muted-foreground sm:text-left">
          <p>{labels.copyright}</p>
        </div>
      </div>
    </MotionSection>
  )
}

function FooterColumn({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div>
      <h2 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-foreground">
        {title}
      </h2>
      <ul className="flex flex-col gap-3">{children}</ul>
    </div>
  )
}

function FooterLink({
  href,
  children,
}: {
  href: "/" | "/about" | "/services" | "/booking" | "/contact"
  children: React.ReactNode
}) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        {children}
      </Link>
    </li>
  )
}
