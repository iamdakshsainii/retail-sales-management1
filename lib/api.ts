import type { SalesFilters, SalesResponse, FilterOptions } from "./types"

const API_BASE = "/api"

export async function fetchSales(filters: SalesFilters): Promise<SalesResponse> {
  const params = new URLSearchParams()

  if (filters.search) params.set("search", filters.search)
  if (filters.customerRegions) filters.customerRegions.forEach((r) => params.append("customerRegions", r))
  if (filters.genders) filters.genders.forEach((g) => params.append("genders", g))
  if (filters.ageMin !== undefined) params.set("ageMin", filters.ageMin.toString())
  if (filters.ageMax !== undefined) params.set("ageMax", filters.ageMax.toString())
  if (filters.productCategories) filters.productCategories.forEach((c) => params.append("productCategories", c))
  if (filters.tags) filters.tags.forEach((t) => params.append("tags", t))
  if (filters.paymentMethods) filters.paymentMethods.forEach((p) => params.append("paymentMethods", p))
  if (filters.dateStart) params.set("dateStart", filters.dateStart)
  if (filters.dateEnd) params.set("dateEnd", filters.dateEnd)
  if (filters.sortBy) params.set("sortBy", filters.sortBy)
  if (filters.sortOrder) params.set("sortOrder", filters.sortOrder)
  if (filters.page) params.set("page", filters.page.toString())
  if (filters.limit) params.set("limit", filters.limit.toString())

  const response = await fetch(`${API_BASE}/sales?${params.toString()}`)
  if (!response.ok) {
    throw new Error("Failed to fetch sales data")
  }
  return response.json()
}

export async function fetchFilterOptions(): Promise<FilterOptions> {
  const response = await fetch(`${API_BASE}/sales/options`)
  if (!response.ok) {
    throw new Error("Failed to fetch filter options")
  }
  return response.json()
}
