import createMiddleware from "next-intl/middleware"
import type { NextRequest } from "next/server"
import { routing } from "./i18n/routing"

const localize = createMiddleware(routing)

export default function proxy(request: NextRequest) {
  const response = localize(request)

  // A rewrite to the same URL can loop on a self-hosted base path.
  if (request.nextUrl.basePath && response.headers.get("x-middleware-rewrite") === request.url) {
    response.headers.delete("x-middleware-rewrite")
    response.headers.set("x-middleware-next", "1")
  }

  return response
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
}
