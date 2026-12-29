// Copie les ressources statiques dans la sortie autonome de Next.js.
import { cpSync, existsSync, mkdirSync } from "node:fs"
import { dirname, join } from "node:path"

const standalonePath = join(process.cwd(), ".next", "standalone")
const staticPath = join(process.cwd(), ".next", "static")
const publicPath = join(process.cwd(), "public")

if (existsSync(standalonePath)) {
  const standaloneNextPath = join(standalonePath, ".next")
  mkdirSync(standaloneNextPath, { recursive: true })

  if (existsSync(staticPath)) {
    const destination = join(standaloneNextPath, "static")
    mkdirSync(dirname(destination), { recursive: true })
    cpSync(staticPath, destination, { recursive: true })
  }

  if (existsSync(publicPath)) {
    cpSync(publicPath, join(standalonePath, "public"), { recursive: true })
  }
}
