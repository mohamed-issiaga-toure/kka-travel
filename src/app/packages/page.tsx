// Redirige les anciens packages vers les réservations localisées.
import { redirect } from "next/navigation"

export default function PackagesPage() {
  redirect("/fr/booking")
}
