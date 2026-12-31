import { z } from "zod"

export const LocalizedSchema = z.object({
  fr: z.string(),
  en: z.string(),
}).strict()

export const LocaleSchema = z.enum(["fr", "en"])

const EmailFieldSchema = z.union([z.string(), LocalizedSchema])

const SocialLinkSchema = z.object({
  label: LocalizedSchema,
  url: z.string(),
}).strict()

const BusinessAxisSchema = z.object({
  id: z.string(),
  name: LocalizedSchema,
}).strict()

const SiteServiceItemSchema = z.object({
  id: z.string(),
  name: LocalizedSchema,
  description: LocalizedSchema,
}).strict()

export const SiteSchema = z.object({
  name: LocalizedSchema,
  slogans: z.object({
    primary: LocalizedSchema,
    secondary: z.array(LocalizedSchema),
  }).strict(),
  presentation: LocalizedSchema,
  aboutPresentation: LocalizedSchema,
  logoPath: z.string(),
  businessAxes: z.array(BusinessAxisSchema),
  services: z.array(SiteServiceItemSchema),
  foundedYear: LocalizedSchema,
  teamLanguages: LocalizedSchema,
  teamLanguagesExample: z.boolean(),
  contacts: z.object({
    primaryPhones: z.array(z.string()),
    secondaryPhone: LocalizedSchema,
    primaryEmail: EmailFieldSchema,
    secondaryEmail: EmailFieldSchema,
    address: LocalizedSchema,
    officeHours: LocalizedSchema,
    officeHoursExample: z.boolean(),
    assistance: LocalizedSchema,
  }).strict(),
  socialLinks: z.array(SocialLinkSchema),
  domain: z.string(),
  pricing: z.object({
    currency: z.string(),
    currencyDecision: LocalizedSchema,
    businessPrice: LocalizedSchema,
    packagePrice: LocalizedSchema,
    example: z.boolean(),
  }).strict(),
}).strict()

export const DestinationSchema = z.object({
  id: z.string(),
  imageUrl: z.string(),
  flag: z.string(),
  themeColor: z.string(),
  href: z.string(),
  location: LocalizedSchema,
  stats: LocalizedSchema,
}).strict()

export const FeaturedDestinationSchema = DestinationSchema

export const PackageSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: LocalizedSchema,
  destinationSlug: z.string(),
  durationDays: z.number().nullable(),
  price: z.number().nullable(),
  priceLabel: LocalizedSchema,
  status: LocalizedSchema,
  requiresConfirmation: z.boolean(),
  example: z.boolean(),
}).strict()

export const ServiceSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: LocalizedSchema,
  description: LocalizedSchema,
  example: z.boolean(),
}).strict()

export const BlogPostSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: LocalizedSchema,
  excerpt: LocalizedSchema,
  example: z.boolean(),
}).strict()

export const TestimonialSchema = z.object({
  id: z.string(),
  author: LocalizedSchema,
  quote: LocalizedSchema,
  example: z.boolean(),
}).strict()

export const FaqSchema = z.object({
  id: z.string(),
  question: LocalizedSchema,
  answer: LocalizedSchema,
  example: z.boolean(),
}).strict()

export const DestinationsSchema = z.array(DestinationSchema)
export const PackagesSchema = z.array(PackageSchema)
export const ServicesSchema = z.array(ServiceSchema)
export const BlogSchema = z.array(BlogPostSchema)
export const TestimonialsSchema = z.array(TestimonialSchema)
export const FaqsSchema = z.array(FaqSchema)

export const MessagesSchema = z.object({
  nav: z.object({
    label: z.string(),
    home: z.string(),
    about: z.string(),
    services: z.string(),
    booking: z.string(),
    blog: z.string(),
    contact: z.string(),
    language: z.string(),
    french: z.string(),
    english: z.string(),
    switchToFrench: z.string(),
    switchToEnglish: z.string(),
    lightMode: z.string(),
    darkMode: z.string(),
    toggleTheme: z.string(),
    call: z.string(),
    whatsapp: z.string(),
    menu: z.string(),
    openMenu: z.string(),
    closeMenu: z.string(),
  }).strict(),
  common: z.object({
    contactUs: z.string(),
    discoverServices: z.string(),
    requestQuote: z.string(),
    duration: z.string(),
    price: z.string(),
    exampleNotice: z.string(),
    missingContent: z.string(),
  }).strict(),
  metadata: z.object({
    homeTitle: z.string(),
    homeDescription: z.string(),
    aboutTitle: z.string(),
    aboutDescription: z.string(),
    servicesTitle: z.string(),
    servicesDescription: z.string(),
    bookingTitle: z.string(),
    bookingDescription: z.string(),
    blogTitle: z.string(),
    blogDescription: z.string(),
    contactTitle: z.string(),
    contactDescription: z.string(),
  }).strict(),
  home: z.object({
    eyebrow: z.string(),
    servicesHeading: z.string(),
    destinationsHeading: z.string(),
    packagesHeading: z.string(),
    businessTravelAndPurchasing: z.string(),
    businessCategory: z.string(),
    leisureCategory: z.string(),
    featuredDestinationsHeading: z.string(),
    featuredDestinationsSubtitle: z.string(),
    vocationLabel: z.string(),
    axisLabel: z.string(),
    classLabel: z.string(),
    destinationImageAlt: z.string(),
    pillar1Title: z.string(),
    pillar1Desc: z.string(),
    pillar2Title: z.string(),
    pillar2Desc: z.string(),
    pillar3Title: z.string(),
    pillar3Desc: z.string(),
    pillar4Title: z.string(),
    pillar4Desc: z.string(),
    pillar5Title: z.string(),
    pillar5Desc: z.string(),
    pillar6Title: z.string(),
    pillar6Desc: z.string(),
    presentationEyebrow: z.string().optional(),
    presentationHeading: z.string(),
    presentationSubheading: z.string().optional(),
    presentationPillar1: z.string().optional(),
    presentationPillar2: z.string().optional(),
    presentationPillar3: z.string().optional(),
    presentationImageAlt: z.string().optional(),
    processEyebrow: z.string().optional(),
    processHeading: z.string().optional(),
    processSubtitle: z.string().optional(),
    processStep1Label: z.string().optional(),
    processStep1Title: z.string().optional(),
    processStep1Desc: z.string().optional(),
    processStep2Label: z.string().optional(),
    processStep2Title: z.string().optional(),
    processStep2Desc: z.string().optional(),
    processStep3Label: z.string().optional(),
    processStep3Title: z.string().optional(),
    processStep3Desc: z.string().optional(),
    processStep4Label: z.string().optional(),
    processStep4Title: z.string().optional(),
    processStep4Desc: z.string().optional(),
    ctaHeading: z.string(),
    ctaSubtitle: z.string(),
    ctaButton: z.string(),
  }).passthrough(),
  about: z.object({
    eyebrow: z.string(),
    heading: z.string(),
    agencyDetails: z.string(),
    founded: z.string(),
    teamLanguages: z.string(),
    teamLanguagesDisclaimer: z.string(),
    officeHours: z.string(),
    hoursDisclaimer: z.string(),
    assistance: z.string(),
    address: z.string(),
    processEyebrow: z.string(),
    processHeading: z.string(),
    processSubtitle: z.string(),
    processStep1Title: z.string(),
    processStep1Description: z.string(),
    processStep2Title: z.string(),
    processStep2Description: z.string(),
    processStep3Title: z.string(),
    processStep3Description: z.string(),
    processStep4Title: z.string(),
    processStep4Description: z.string(),
  }).strict(),
  services: z.object({
    eyebrow: z.string(),
    heading: z.string(),
  }).strict(),
  servicesPage: z.object({
    hero: z.object({
      trustBadge: z.string(),
      headlineLine1: z.string(),
      headlineLine2: z.string(),
      subtitle: z.string(),
      primaryCta: z.string(),
      secondaryCta: z.string(),
    }).strict(),
    grid: z.object({
      title: z.string(),
      subtitle: z.string(),
      exploreLabel: z.string(),
      loadingLabel: z.string(),
    }).strict(),
    defaultServiceDescription: z.string(),
    process: z.object({
      badge: z.string(),
      title: z.string(),
      subtitle: z.string(),
      steps: z.array(
        z.object({
          number: z.string(),
          title: z.string(),
          description: z.string(),
          iconKey: z.enum(["brief", "quote", "departure"]),
        }).strict()
      ),
    }).strict(),
    cta: z.object({
      badge: z.string(),
      title: z.string(),
      subtitle: z.string(),
      primaryLabel: z.string(),
      whatsappLabel: z.string(),
    }).strict(),
  }).strict(),
  booking: z.object({
    eyebrow: z.string(),
    heading: z.string(),
    intro: z.string(),
    phone: z.string(),
    email: z.string(),
    packagesHeading: z.string(),
    packagePrice: z.string(),
    packageNeedsConfirmation: z.string(),
  }).strict(),
  blog: z.object({
    eyebrow: z.string(),
    heading: z.string(),
    placeholder: z.string(),
  }).strict(),
  contact: z.object({
    eyebrow: z.string().optional(),
    heading: z.string().optional(),
    phone: z.string().optional(),
    email: z.string().optional(),
    address: z.string().optional(),
    facebook: z.string().optional(),
    notPublished: z.string().optional(),
    badge: z.string(),
    title: z.string(),
    description: z.string(),
    info: z.object({
      title: z.string(),
      subtitle: z.string(),
    }).strict(),
    form: z.object({
      title: z.string(),
      subtitle: z.string(),
      optional: z.string(),
      acknowledgement: z.string(),
      fullName: z.object({
        label: z.string(),
        placeholder: z.string(),
      }).strict(),
      phone: z.object({
        label: z.string(),
        placeholder: z.string(),
      }).strict(),
      email: z.object({
        label: z.string(),
        placeholder: z.string(),
      }).strict(),
      service: z.object({
        label: z.string(),
        placeholder: z.string(),
      }).strict(),
      destination: z.object({
        label: z.string(),
        placeholder: z.string(),
      }).strict(),
      travelDate: z.object({
        label: z.string(),
        placeholder: z.string(),
      }).strict(),
      message: z.object({
        label: z.string(),
        placeholder: z.string(),
      }).strict(),
      submit: z.string(),
      whatsapp: z.string(),
    }).strict(),
    services: z.object({
      ticketing: z.string(),
      visa: z.string(),
      hotel: z.string(),
      business: z.string(),
      tourism: z.string(),
      omra: z.string(),
      insurance: z.string(),
      other: z.string(),
    }).strict(),
    destinations: z.object({
      china: z.string(),
      dubai: z.string(),
      egypt: z.string(),
      omra: z.string(),
      morocco: z.string(),
      turkey: z.string(),
      other: z.string(),
    }).strict(),
    whatsapp: z.object({
      greeting: z.string(),
      name: z.string(),
      phone: z.string(),
      service: z.string(),
      destination: z.string(),
      travelDate: z.string(),
      message: z.string(),
    }).strict(),
  }).strict(),
  footer: z.object({
    navigation: z.string(),
    businessAxes: z.string(),
    services: z.string(),
    copyright: z.string(),
  }).strict(),
}).strict()

export type Locale = z.infer<typeof LocaleSchema>
export type Localized = z.infer<typeof LocalizedSchema>
export type Messages = z.infer<typeof MessagesSchema>
export type SiteData = z.infer<typeof SiteSchema>
export type Destination = z.infer<typeof DestinationSchema>
export type FeaturedDestination = z.infer<typeof FeaturedDestinationSchema>
export type TravelPackage = z.infer<typeof PackageSchema>
export type Service = z.infer<typeof ServiceSchema>
export type BlogPost = z.infer<typeof BlogPostSchema>
export type Testimonial = z.infer<typeof TestimonialSchema>
export type Faq = z.infer<typeof FaqSchema>