// Redirige l’ancien contact vers le parcours KKA TRAVEL localisé.
import { redirect } from "next/navigation"

export default function ContactPage() {
  redirect("/fr/contact")
}
