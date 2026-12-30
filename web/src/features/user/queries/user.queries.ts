"use client";

import { api } from "@/lib/axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { userKeys } from "./user.keys";
import { User } from "../types/user.type";
import { changeEmail, changePassword, updateUser } from "@/lib/auth-client";
import type { UpdatePasswordInput } from "../schemas/user.schema";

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

export function useUpdateUserName() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (name: string) => {
      const { data, error } = await updateUser({ name });

      if (error) throw error;

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: userKeys.all,
      });
    },
  });
}

export function useChangeUserEmail() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (email: string) => {
      const { data, error } = await changeEmail({
        newEmail: email,
      });

      if (error) throw error;

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: userKeys.all,
      });
    },
  });
}

export function useUpdatePassword() {
  return useMutation({
    mutationFn: async (data: UpdatePasswordInput) => {
      const { data: result, error } = await changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      });

      if (error) throw error;

      return result;
    },
  });
}
