// Redirige les anciennes fiches destination vers les services localisés.
import { redirect } from "next/navigation"

export default function DestinationPage() {
  redirect("/fr/services")
}
