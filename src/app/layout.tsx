import type { Metadata } from "next";
import { headers } from "next/headers";
import { Plus_Jakarta_Sans, Sora, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";
import siteData from "@/data/site.json";
import { SiteSchema } from "@/data/schema";

const site = SiteSchema.parse(siteData);

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const display = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

// Force dynamic rendering so pages don't try to access the database during build
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: site.name.fr,
    template: `%s | ${site.name.fr}`,
  },
  description: site.presentation.fr,
  icons: {
    icon: "/favicon.ico",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const requestHeaders = await headers();
  const locale = requestHeaders.get("x-next-intl-locale") === "en" ? "en" : "fr";

  return (
    <html lang={locale} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#c8860b" />
      </head>
      <body
        className={`${sans.variable} ${display.variable} ${mono.variable} antialiased bg-background text-foreground min-h-screen flex flex-col overflow-x-hidden`}
      >
        <Script id="theme-init" strategy="beforeInteractive">
          {`(() => {
            const storageKey = "kka-theme";
            let theme = "light";
            try {
              const storedTheme = localStorage.getItem(storageKey);
              if (storedTheme === "light" || storedTheme === "dark") {
                theme = storedTheme;
              } else if (storedTheme) {
                localStorage.setItem(storageKey, "light");
              }
            } catch {}

            const root = document.documentElement;
            root.classList.remove("light", "dark");
            root.classList.add(theme);
            root.style.colorScheme = theme;
          })();`}
        </Script>
        <Script id="legacy-service-worker-cleanup" strategy="beforeInteractive">
          {`if ("serviceWorker" in navigator) {
            navigator.serviceWorker
              .getRegistrations()
              .then((registrations) =>
                Promise.all(registrations.map((registration) => registration.unregister()))
              )
              .catch((error) => {
                console.error("Failed to unregister legacy service workers", error);
              });
          }`}
        </Script>
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <Toaster />
        <SonnerToaster />
      </body>
    </html>
  );
}
