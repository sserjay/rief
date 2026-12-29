import "server-only";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { isAxiosError } from "axios";

import { api } from "./axios";

export async function getSession() {
  const requestHeaders = await headers();

  try {
    const { data } = await api.get("/auth/api/get-session", {
      headers: {
        cookie: requestHeaders.get("cookie") ?? "",
      },
    });

    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 401) {
      return null;
    }

    throw error;
  }
}

export async function requireGuest() {
  const data = await getSession();

  if (data?.user) {
    redirect("/dashboard");
  }

  return {
    session: data?.session ?? null,
    user: data?.user ?? null,
  };
}
