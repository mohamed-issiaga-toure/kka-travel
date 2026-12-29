"use client";

// Encapsule le fournisseur de thème next-themes pour l'application KKA Travel.
import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  // L'initialisation du thème est exécutée par next/script dans RootLayout.
  return (
    <NextThemesProvider
      {...props}
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
      storageKey="kka-theme"
      scriptProps={{ ...props.scriptProps, type: "application/json" }}
    >
      {children}
    </NextThemesProvider>
  );
}