import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { serviceKeys } from "./service.keys";

import {
  createService,
  deleteService,
  getCurrentServices,
  getService,
  updateService,
} from "../api/service.api";
import { profileKeys } from "@/features/profile/queries/profile.keys";

// Get all current user's services
export function useGetCurrentServices() {
  return useQuery({
    queryKey: serviceKeys.list(),
    queryFn: getCurrentServices,
  });
}

// Get one service
export function useGetService(id: string) {
  return useQuery({
    queryKey: serviceKeys.detail(id),
    queryFn: () => getService(id),
    enabled: !!id,
  });
}

// Create service
export function useCreateService() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createService,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: serviceKeys.all,
      });

      queryClient.invalidateQueries({
        queryKey: profileKeys.all,
      });
    },
  });
}

// Update service
export function useUpdateService() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateService,
    onSuccess: (service) => {
      queryClient.setQueryData(serviceKeys.detail(service.id), service);

      queryClient.invalidateQueries({
        queryKey: serviceKeys.list(),
      });

      queryClient.invalidateQueries({
        queryKey: profileKeys.all,
      });
    },
  });
}

// Delete service
export function useDeleteService() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteService,
    onSuccess: (_, id) => {
      queryClient.removeQueries({
        queryKey: serviceKeys.detail(id),
      });

      queryClient.invalidateQueries({
        queryKey: serviceKeys.list(),
      });

      queryClient.invalidateQueries({
        queryKey: profileKeys.all,
      });
    },
  });
}
