// Redirige l’ancien FAQ vers la page de contact localisée.
import { redirect } from "next/navigation"

export default function FaqPage() {
  redirect("/fr/contact")
}
