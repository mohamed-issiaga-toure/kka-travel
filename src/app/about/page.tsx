// Redirige l’ancien itinéraire public vers la page À propos KKA TRAVEL localisée.
import { redirect } from "next/navigation"

export const dynamic = "force-dynamic"

export default function AboutPage() {
  redirect("/fr/about")
}
