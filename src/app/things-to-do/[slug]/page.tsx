// Redirige les anciennes fiches activité vers les services.
import { redirect } from "next/navigation"

export default function ThingToDoPage() {
  redirect("/fr/services")
}
