// Redirige les anciens articles vers le blog KKA TRAVEL localisé.
import { redirect } from "next/navigation"

export default function BlogArticlePage() {
  redirect("/fr/blog")
}
