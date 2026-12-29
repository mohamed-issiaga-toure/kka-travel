import createMiddleware from "next-intl/middleware"
import { routing } from "@/i18n/routing"

export default createMiddleware(routing)

export const config = {
  matcher: [
    "/",
    "/(fr|en)/:path*",
    "/((?!api|admin|destinations|packages|faq|guide|ladakh|things-to-do|compare|plan-your-trip|_next|.*\\..*).*)",
  ],
}
