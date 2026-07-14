export const searchQueryKeys = {
  all: ["locations"] as const,
  search: (query: string) => [...searchQueryKeys.all, query.trim().toLowerCase()] as const,
};
