import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { profileKeys } from "./profile.keys";
import {
  createProfile,
  getCurrentProfile,
  getPublicProfile,
  updateProfile,
  updateProfileType,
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

export function useCreateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProfile,
    onSuccess: (profile) => {
      queryClient.setQueryData(profileKeys.current(), profile);
    },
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

export function useUpdateProfileType() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProfileType,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: profileKeys.all,
      });
    },
  });
}
