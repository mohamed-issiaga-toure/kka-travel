// Redirige l’ancien guide vers la présentation localisée.
import { redirect } from "next/navigation"

export default function GuidePage() {
  redirect("/fr/about")
}
