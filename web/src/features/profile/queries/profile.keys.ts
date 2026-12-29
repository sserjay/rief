export const profileKeys = {
  all: ["profile"] as const,

  current: () => [...profileKeys.all, "me"] as const,

  public: (handle: string) => [...profileKeys.all, "public", handle] as const,
};
