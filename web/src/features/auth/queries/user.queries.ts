"use client";

import { api } from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

import { userKeys } from "./user.keys";
import { User } from "../types/user.type";

async function getCurrentUser() {
  const { data } = await api.get<{ user: User } | null>(
    "/auth/api/get-session",
  );
  return data?.user ?? null;
}

export function useUser() {
  return useQuery({
    queryKey: userKeys.current(),
    queryFn: getCurrentUser,
  });
}
