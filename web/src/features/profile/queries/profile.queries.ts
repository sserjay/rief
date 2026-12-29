import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { profileKeys } from "./profile.keys";
import {
  getCurrentProfile,
  getPublicProfile,
  updateProfile,
} from "../api/profile.api";

export function useGetPublicProfile(handle: string) {
  return useQuery({
    queryKey: profileKeys.public(handle),
    queryFn: () => getPublicProfile(handle),
    enabled: !!handle,
  });
}

export function useGetCurrentProfile() {
  return useQuery({
    queryKey: profileKeys.current(),
    queryFn: getCurrentProfile,
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: profileKeys.all,
      });
    },
  });
}
