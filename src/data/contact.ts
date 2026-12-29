export interface ContactLinkItem {
  id: string
  type: "address" | "phone" | "email"
  label: string
  href?: string
}

export const CONTACT_INFO = {
  address: {
    fr: "Gbessia Cité de l'Air, près de l'Aéroport — Conakry, Guinée",
    en: "Gbessia Cité de l'Air, near the Airport — Conakry, Guinea",
  },
  phones: ["+224 610 55 25 87", "+224 627 99 15 30"],
  email: "Kadyplus33@gmail.com",
  whatsappNumber: "224610552587",
} as const

export const CONTACT_SERVICE_IDS = [
  "ticketing",
  "visa",
  "hotel",
  "business",
  "tourism",
  "omra",
  "insurance",
  "other",
] as const

export type ContactServiceId = (typeof CONTACT_SERVICE_IDS)[number]

export const CONTACT_DESTINATION_IDS = [
  "china",
  "dubai",
  "egypt",
  "omra",
  "morocco",
  "turkey",
  "other",
] as const

export type ContactDestinationId = (typeof CONTACT_DESTINATION_IDS)[number]

export const GLOBE_CITY_COORDINATES: Record<string, [number, number]> = {
  conakry: [9.6412, -13.5784],
  dubai: [25.2048, 55.2708],
  cairo: [30.0444, 31.2357],
  istanbul: [41.0082, 28.9784],
  marrakech: [31.6295, -7.9811],
  mecca: [21.4225, 39.8262],
  beijing: [39.9042, 116.4074],
}

export const GLOBE_ROTATE_CITIES = [
  "conakry",
  "dubai",
  "cairo",
  "istanbul",
  "marrakech",
  "mecca",
  "beijing",
] as const
