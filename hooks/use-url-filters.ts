"use client"

import { useSearchParams, useRouter, usePathname } from "next/navigation"
import { useCallback, useMemo } from "react"
import type { SalesFilters } from "@/lib/types"

export function useUrlFilters() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const filters: SalesFilters = useMemo(
    () => ({
      search: searchParams.get("search") || undefined,
      customerRegions: searchParams.getAll("customerRegions").filter(Boolean),
      genders: searchParams.getAll("genders").filter(Boolean),
      ageMin: searchParams.get("ageMin") ? Number.parseInt(searchParams.get("ageMin")!) : undefined,
      ageMax: searchParams.get("ageMax") ? Number.parseInt(searchParams.get("ageMax")!) : undefined,
      productCategories: searchParams.getAll("productCategories").filter(Boolean),
      tags: searchParams.getAll("tags").filter(Boolean),
      paymentMethods: searchParams.getAll("paymentMethods").filter(Boolean),
      dateStart: searchParams.get("dateStart") || undefined,
      dateEnd: searchParams.get("dateEnd") || undefined,
      sortBy: (searchParams.get("sortBy") as SalesFilters["sortBy"]) || "date",
      sortOrder: (searchParams.get("sortOrder") as SalesFilters["sortOrder"]) || "desc",
      page: Number.parseInt(searchParams.get("page") || "1"),
      limit: Number.parseInt(searchParams.get("limit") || "10"),
    }),
    [searchParams],
  )

  const updateFilters = useCallback(
    (newFilters: Partial<SalesFilters>) => {
      const params = new URLSearchParams()

      const merged = { ...filters, ...newFilters }

      // Reset page to 1 when filters change (except when page itself is being changed)
      if (!("page" in newFilters)) {
        merged.page = 1
      }

      if (merged.search) params.set("search", merged.search)
      if (merged.customerRegions) merged.customerRegions.forEach((r) => params.append("customerRegions", r))
      if (merged.genders) merged.genders.forEach((g) => params.append("genders", g))
      if (merged.ageMin !== undefined) params.set("ageMin", merged.ageMin.toString())
      if (merged.ageMax !== undefined) params.set("ageMax", merged.ageMax.toString())
      if (merged.productCategories) merged.productCategories.forEach((c) => params.append("productCategories", c))
      if (merged.tags) merged.tags.forEach((t) => params.append("tags", t))
      if (merged.paymentMethods) merged.paymentMethods.forEach((p) => params.append("paymentMethods", p))
      if (merged.dateStart) params.set("dateStart", merged.dateStart)
      if (merged.dateEnd) params.set("dateEnd", merged.dateEnd)
      if (merged.sortBy) params.set("sortBy", merged.sortBy)
      if (merged.sortOrder) params.set("sortOrder", merged.sortOrder)
      if (merged.page && merged.page > 1) params.set("page", merged.page.toString())
      if (merged.limit && merged.limit !== 10) params.set("limit", merged.limit.toString())

      router.push(`${pathname}?${params.toString()}`, { scroll: false })
    },
    [filters, router, pathname],
  )

  const clearFilters = useCallback(() => {
    router.push(pathname, { scroll: false })
  }, [router, pathname])

  return { filters, updateFilters, clearFilters }
}
