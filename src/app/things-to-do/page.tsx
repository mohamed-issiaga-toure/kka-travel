// Redirige les anciennes activités vers les services localisés.
import { redirect } from "next/navigation"

export default function ThingsToDoPage() {
  redirect("/fr/services")
}
