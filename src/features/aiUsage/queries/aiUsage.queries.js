// TanStack Query
import { keepPreviousData, queryOptions } from "@tanstack/react-query";

// Query keys
import { createQueryKeys } from "@/shared/lib/query";

// API
import { aiUsageAPI } from "../api/aiUsage.api";

export const aiUsageKeys = createQueryKeys("ai-usage");

export const aiUsageQueries = {
  /**
   * ⚠️ `keepPreviousData`: davr almashganda sahifa bo'sh kartalarga
   * "sakramaydi" — yangi javob kelguncha eski raqamlar turadi.
   */
  report: ({ from, to }) =>
    queryOptions({
      queryKey: aiUsageKeys.list({ from, to }),
      queryFn: () => aiUsageAPI.getReport({ from, to }).then((r) => r.data.data),
      staleTime: 60 * 1000,
      placeholderData: keepPreviousData,
    }),
};
