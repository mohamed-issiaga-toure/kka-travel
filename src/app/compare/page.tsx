// Redirige l’ancien comparateur vers les services localisés.
import { redirect } from "next/navigation"

export default function ComparePage() {
  redirect("/fr/services")
}
