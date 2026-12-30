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

export async function getProfile() {
  const requestHeaders = await headers();

  try {
    const { data } = await api.get("/profile/me", {
      headers: {
        cookie: requestHeaders.get("cookie") ?? "",
      },
    });

    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 404) {
      return null;
    }

    throw error;
  }
}

export async function requireAuth() {
  const session = await getSession();

  if (!session?.user) {
    redirect("/login");
  }

  return session;
}

export async function requireProfile() {
  await requireAuth();

  const profile = await getProfile();

  if (!profile) {
    redirect("/onboarding");
  }

  return profile;
}

export async function requireOnboarding() {
  await requireAuth();

  const profile = await getProfile();

  if (profile) {
    redirect("/dashboard");
  }
}

export async function requireGuest() {
  const session = await getSession();

  if (session?.user) {
    const profile = await getProfile();

    redirect(profile ? "/dashboard" : "/onboarding");
  }

  return {
    session: session?.session ?? null,
    user: session?.user ?? null,
  };
}
