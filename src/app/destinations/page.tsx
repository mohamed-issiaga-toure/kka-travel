// Redirige les anciennes destinations vers les services localisés.
import { redirect } from "next/navigation"

export default function DestinationsPage() {
  redirect("/fr/services")
}
