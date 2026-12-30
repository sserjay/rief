import { NextRequest, NextResponse } from "next/server";
import { isAxiosError } from "axios";

import { api } from "@/lib/axios";

export async function proxy(request: NextRequest) {
  const cookie = request.headers.get("cookie") ?? "";
  const isOnboarding = request.nextUrl.pathname.startsWith("/onboarding");
  const redirectTo = (path: string) =>
    NextResponse.redirect(new URL(path, request.url));

  try {
    const { data: session } = await api.get("/auth/api/get-session", {
      headers: { cookie },
    });

    if (!session?.user) return redirectTo("/login");

    let profile = null;

    try {
      ({ data: profile } = await api.get("/profile/me", {
        headers: { cookie },
      }));
    } catch (error) {
      if (!(isAxiosError(error) && error.response?.status === 404)) {
        throw error;
      }
    }

    if (isOnboarding) {
      return profile ? redirectTo("/dashboard") : NextResponse.next();
    }

    return profile ? NextResponse.next() : redirectTo("/onboarding");
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 401) {
      return redirectTo("/login");
    }

    return new NextResponse("Service unavailable", { status: 503 });
  }
}

export const config = {
  matcher: [
    "/onboarding/:path*",
    "/dashboard/:path*",
    "/services/:path*",
    "/inquiries/:path*",
    "/customers/:path*",
    "/bookings/:path*",
    "/settings/:path*",
  ],
};
