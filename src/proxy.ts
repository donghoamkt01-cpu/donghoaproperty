import createMiddleware from "next-intl/middleware";
import { NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = (request: NextRequest) => Promise.resolve(createMiddleware(routing)(request));

export default async function proxy(request: NextRequest) {
  const intlResponse = await intlMiddleware(request);
  return intlResponse;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|_next|_vercel|admin|.*\\..*).*)"],
};
