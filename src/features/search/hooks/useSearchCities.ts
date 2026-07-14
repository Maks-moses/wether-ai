import { useQuery } from "@tanstack/react-query";

import { searchCities } from "../api/geocoding.service";
import { searchQueryKeys } from "../constants/query-keys";

const MIN_QUERY_LENGTH = 2;

export function useSearchCities(query: string) {
  const trimmedQuery = query.trim();

  return useQuery({
    queryKey: searchQueryKeys.search(trimmedQuery),
    queryFn: () => searchCities(trimmedQuery),
    enabled: trimmedQuery.length >= MIN_QUERY_LENGTH,
    staleTime: 1000 * 60 * 60,
  });
}
