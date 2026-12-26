import "server-only";

import { headers } from "next/headers";
import { api } from "./axios";
import { isAxiosError } from "axios";

/**
 * Retrieves the currently authenticated user's session.
 *
 * Reads the request cookies and forwards them to the Better Auth
 * session endpoint.
 *
 * @returns The current session or null if the user is not authenticated.
 * @throws Any unexpected API or server error.
 */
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
    // A 401 means the user has no valid session.
    if (isAxiosError(error) && error.response?.status === 401) {
      return null;
    }

    // Re-throw unexpected errors instead of silently ignoring them.
    throw error;
  }
}
