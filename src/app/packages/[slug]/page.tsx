// Redirige les anciens détails de package vers les réservations.
import { redirect } from "next/navigation"

export default function PackagePage() {
  redirect("/fr/booking")
}
