"use client"

import useSWR from "swr"
import { fetchSales, fetchFilterOptions } from "@/lib/api"
import type { SalesFilters, SalesResponse, FilterOptions } from "@/lib/types"

export function useSalesData(filters: SalesFilters) {
  const { data, error, isLoading, mutate } = useSWR<SalesResponse>(["sales", filters], () => fetchSales(filters), {
    revalidateOnFocus: false,
    keepPreviousData: true,
  })

  return {
    data,
    isLoading,
    isError: !!error,
    error,
    mutate,
  }
}

export function useFilterOptions() {
  const { data, error, isLoading } = useSWR<FilterOptions>("filterOptions", fetchFilterOptions, {
    revalidateOnFocus: false,
  })

  return {
    options: data,
    isLoading,
    isError: !!error,
  }
}
