export const serviceKeys = {
  all: ["service"] as const,

  lists: () => [...serviceKeys.all, "list"] as const,
  list: () => [...serviceKeys.lists(), "me"] as const,

  details: () => [...serviceKeys.all, "detail"] as const,
  detail: (id: string) => [...serviceKeys.details(), id] as const,
};
