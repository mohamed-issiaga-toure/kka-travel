"use client"

import * as React from "react"
import { useState, useMemo } from "react"
import { useLocale, useTranslations } from "next-intl"
import * as SeparatorPrimitive from "@radix-ui/react-separator"
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  CheckCircle2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { GlobeWireframe } from "@/components/contact/GlobeWireframe"
import {
  CONTACT_INFO,
  CONTACT_SERVICE_IDS,
  CONTACT_DESTINATION_IDS,
  GLOBE_ROTATE_CITIES,
  type ContactDestinationId,
  type ContactLinkItem,
  type ContactServiceId,
} from "@/data/contact"
import { cn } from "@/lib/utils"

const inputBaseClass =
  "w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors duration-150 focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/15 dark:border-white/10 dark:bg-white/[0.03] dark:text-white dark:placeholder:text-slate-500"

const labelBaseClass =
  "text-xs font-semibold tracking-widest uppercase text-muted-foreground dark:text-slate-400"

const FormDots = React.forwardRef<
  React.ComponentRef<typeof SeparatorPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>
>(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => {
  const isHorizontal = orientation === "horizontal"

  return (
    <SeparatorPrimitive.Root
      ref={ref}
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden",
        isHorizontal ? "w-full" : "h-full",
        className,
      )}
      {...props}
    >
      <div
        className={cn("relative", isHorizontal ? "h-4 w-full" : "h-full w-4")}
      >
        <div
          className="absolute inset-0 bg-repeat text-foreground/15 dark:text-white/15"
          style={{
            backgroundImage:
              "radial-gradient(circle, currentColor 0.8px, transparent 0.8px)",
            backgroundSize: isHorizontal ? "6px 100%" : "100% 6px",
            maskImage: isHorizontal
              ? "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)"
              : "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
        />
      </div>
    </SeparatorPrimitive.Root>
  )
})
FormDots.displayName = "FormDots"

function getContactIcon(type: ContactLinkItem["type"]) {
  switch (type) {
    case "address":
      return MapPin
    case "phone":
      return Phone
    case "email":
      return Mail
  }
}

export interface ContactWithGlobeProps {
  defaultDestination?: ContactDestinationId | ""
  className?: string
}

interface ContactFormState {
  fullName: string
  phone: string
  email: string
  service: ContactServiceId | ""
  destination: ContactDestinationId | ""
  travelDate: string
  message: string
}

export function ContactWithGlobe({
  defaultDestination = "",
  className,
}: ContactWithGlobeProps) {
  const t = useTranslations("contact")
  const locale = useLocale()
  const resolvedLocale = locale === "en" ? "en" : "fr"

  const [formData, setFormData] = useState<ContactFormState>({
    fullName: "",
    phone: "",
    email: "",
    service: "",
    destination: defaultDestination,
    travelDate: "",
    message: "",
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const contactLinks = useMemo<ContactLinkItem[]>(() => {
    const phoneItems: ContactLinkItem[] = CONTACT_INFO.phones.map(
      (phone, index) => ({
        id: `phone-${index}`,
        type: "phone",
        label: phone,
        href: `tel:${phone.replace(/\s+/g, "")}`,
      }),
    )

    return [
      {
        id: "address",
        type: "address",
        label: CONTACT_INFO.address[resolvedLocale],
        href: "https://maps.google.com/?q=Gbessia+Cite+de+l'Air+Conakry",
      },
      ...phoneItems,
      {
        id: "email",
        type: "email",
        label: CONTACT_INFO.email,
        href: `mailto:${CONTACT_INFO.email}`,
      },
    ]
  }, [resolvedLocale])

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (isSubmitted) setIsSubmitted(false)
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Brancher ici la Server Action / API route + accusé de réception e-mail
    setIsSubmitted(true)
  }

  const handleWhatsApp = () => {
    const serviceLabel = formData.service
      ? t(`services.${formData.service}`)
      : ""
    const destinationLabel = formData.destination
      ? t(`destinations.${formData.destination}`)
      : ""

    const lines = [
      t("whatsapp.greeting"),
      formData.fullName ? `${t("whatsapp.name")}: ${formData.fullName}` : "",
      formData.phone ? `${t("whatsapp.phone")}: ${formData.phone}` : "",
      serviceLabel ? `${t("whatsapp.service")}: ${serviceLabel}` : "",
      destinationLabel
        ? `${t("whatsapp.destination")}: ${destinationLabel}`
        : "",
      formData.travelDate
        ? `${t("whatsapp.travelDate")}: ${formData.travelDate}`
        : "",
      formData.message ? `${t("whatsapp.message")}: ${formData.message}` : "",
    ]
      .filter(Boolean)
      .join("\n")

    const url = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(lines)}`
    window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <section
      className={cn(
        "relative w-full overflow-x-clip bg-background py-20 text-foreground dark:bg-[#070B14] dark:text-white",
        className,
      )}
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col items-center gap-4 text-center">
          <div className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5">
            <span className="text-sm font-medium text-amber-600 dark:text-amber-400">
              {t("badge")}
            </span>
          </div>

          <h1 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl dark:text-white">
            {t("title")}
          </h1>

          <p className="max-w-xl text-base text-muted-foreground dark:text-slate-400">
            {t("description")}
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1.5">
              <h2 className="text-xl font-semibold text-foreground dark:text-white">
                {t("info.title")}
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground dark:text-slate-400">
                {t("info.subtitle")}
              </p>
            </div>

            <div className="flex flex-col gap-3.5">
              {contactLinks.map((item) => {
                const Icon = getContactIcon(item.type)
                const isExternal = item.href?.startsWith("http")

                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="group flex w-fit items-center gap-3 text-sm text-foreground/85 transition-colors duration-150 hover:text-foreground dark:text-slate-300 dark:hover:text-white"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/60 transition-colors duration-150 group-hover:border-amber-500/40 group-hover:bg-amber-500/10 dark:border-white/10 dark:bg-white/5">
                      <Icon className="h-4 w-4 text-muted-foreground transition-colors duration-150 group-hover:text-amber-600 dark:text-slate-400 dark:group-hover:text-amber-400" />
                    </div>
                    <span>{item.label}</span>
                  </a>
                )
              })}
            </div>

            <div className="relative mt-2 h-56 overflow-hidden sm:h-64">
              <GlobeWireframe
                className="mx-auto aspect-square w-full max-w-md lg:mx-0"
                autoRotate
                autoRotateSpeed={0.35}
                rotateCities={[...GLOBE_ROTATE_CITIES]}
                strokeColor="#f59e0b"
                sphereOutlineColor="#f59e0b"
                strokeWidth={0.85}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent dark:from-[#070B14]" />
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 shadow-xl shadow-black/5 sm:p-8 dark:border-white/10 dark:bg-[#0D1322] dark:shadow-2xl dark:shadow-black/30"
          >
            <div>
              <h2 className="mb-0.5 text-lg font-semibold text-card-foreground dark:text-white">
                {t("form.title")}
              </h2>
              <p className="text-sm text-muted-foreground dark:text-slate-400">
                {t("form.subtitle")}
              </p>
            </div>

            <FormDots />

            {isSubmitted && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{t("form.acknowledgement")}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="fullName" className={labelBaseClass}>
                  {t("form.fullName.label")}{" "}
                  <span className="text-amber-500">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder={t("form.fullName.placeholder")}
                  className={inputBaseClass}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className={labelBaseClass}>
                  {t("form.phone.label")}{" "}
                  <span className="text-amber-500">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={t("form.phone.placeholder")}
                  className={inputBaseClass}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className={labelBaseClass}>
                {t("form.email.label")}{" "}
                <span className="text-amber-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder={t("form.email.placeholder")}
                className={inputBaseClass}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="service" className={labelBaseClass}>
                  {t("form.service.label")}{" "}
                  <span className="text-amber-500">*</span>
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  value={formData.service}
                  onChange={handleChange}
                  className={cn(inputBaseClass, "bg-background dark:bg-[#111827]")}
                >
                  <option value="" disabled>
                    {t("form.service.placeholder")}
                  </option>
                  {CONTACT_SERVICE_IDS.map((serviceId) => (
                    <option key={serviceId} value={serviceId}>
                      {t(`services.${serviceId}`)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="destination" className={labelBaseClass}>
                  {t("form.destination.label")}{" "}
                  <span className="text-amber-500">*</span>
                </label>
                <select
                  id="destination"
                  name="destination"
                  required
                  value={formData.destination}
                  onChange={handleChange}
                  className={cn(inputBaseClass, "bg-background dark:bg-[#111827]")}
                >
                  <option value="" disabled>
                    {t("form.destination.placeholder")}
                  </option>
                  {CONTACT_DESTINATION_IDS.map((destId) => (
                    <option key={destId} value={destId}>
                      {t(`destinations.${destId}`)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="travelDate" className={labelBaseClass}>
                {t("form.travelDate.label")}{" "}
                <span className="font-normal normal-case text-muted-foreground dark:text-slate-500">
                  ({t("form.optional")})
                </span>
              </label>
              <input
                id="travelDate"
                name="travelDate"
                type="text"
                value={formData.travelDate}
                onChange={handleChange}
                placeholder={t("form.travelDate.placeholder")}
                className={inputBaseClass}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className={labelBaseClass}>
                {t("form.message.label")}{" "}
                <span className="text-amber-500">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder={t("form.message.placeholder")}
                className={cn(inputBaseClass, "resize-none py-3")}
              />
            </div>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
              <Button
                type="submit"
                className="group h-11 rounded-xl bg-amber-500 px-7 text-sm font-semibold text-slate-950 hover:bg-amber-400"
              >
                {t("form.submit")}
                <ArrowRight className="ml-1.5 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={handleWhatsApp}
                className="h-11 rounded-xl border-border bg-muted/50 px-6 text-sm font-medium text-foreground hover:bg-muted dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                <MessageCircle className="mr-1.5 h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                {t("form.whatsapp")}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}