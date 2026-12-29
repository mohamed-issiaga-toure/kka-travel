// Redirige l’ancien blog vers le blog localisé de l’agence.
import { redirect } from "next/navigation"

export default function BlogPage() {
  redirect("/fr/blog")
}
