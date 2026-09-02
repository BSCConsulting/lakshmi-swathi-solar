import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const APEX_HOST = "lakshmiswathisolar.in";
const CANONICAL_ORIGIN = "https://www.lakshmiswathisolar.in";

export function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0];
  if (host === APEX_HOST) {
    const url = new URL(request.nextUrl.pathname + request.nextUrl.search, CANONICAL_ORIGIN);
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
};
