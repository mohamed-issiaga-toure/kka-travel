// Redirige l’ancien planificateur vers la réservation localisée.
import { redirect } from "next/navigation"

export default function PlanYourTripPage() {
  redirect("/fr/booking")
}
