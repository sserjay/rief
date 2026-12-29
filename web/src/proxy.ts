import { NextRequest, NextResponse } from "next/server";
import { isAxiosError } from "axios";
import { api } from "@/lib/axios";

export async function proxy(request: NextRequest) {
  try {
    const { data } = await api.get("/auth/api/get-session", {
      headers: { cookie: request.headers.get("cookie") ?? "" },
    });

    if (data?.user) {
      return NextResponse.next();
    }
  } catch (error) {
    if (!isAxiosError(error) || error.response?.status !== 401) {
      return new NextResponse("Service unavailable", { status: 503 });
    }
  }

  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/bookings/:path*",
    "/customers/:path*",
    "/settings/:path*",
  ],
};
