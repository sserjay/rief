"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

interface QueryProviderProps {
  children: React.ReactNode;
}

export function QueryProvider({ children }: QueryProviderProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // Data stays fresh for 1 minute
            staleTime: 60 * 1000,

            // Keep inactive queries in cache for 5 minutes
            gcTime: 5 * 60 * 1000,

            // Retry failed requests once
            retry: 1,

            // Avoid unnecessary background requests
            refetchOnWindowFocus: false,

            // Refetch stale data when reconnecting
            refetchOnReconnect: true,

            // Refetch stale data when a component mounts
            refetchOnMount: true,
          },

          mutations: {
            // Don't automatically retry mutations
            retry: 0,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}

      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
