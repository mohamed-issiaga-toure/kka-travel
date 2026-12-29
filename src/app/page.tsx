// Redirige l’ancien accueil public vers l’accueil KKA TRAVEL localisé.
import { redirect } from "next/navigation"

export default function Page() {
  redirect("/fr")
}
