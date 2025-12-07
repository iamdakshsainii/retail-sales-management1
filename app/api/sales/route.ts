import { type NextRequest, NextResponse } from "next/server"
import { loadSalesData } from "@/lib/services/data-service"
import { searchSales } from "@/lib/services/search-service"
import { filterSales } from "@/lib/services/filter-service"
import { sortSales } from "@/lib/services/sort-service"
import { paginateSales } from "@/lib/services/pagination-service"
import type { SalesFilters } from "@/lib/types"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)

    const filters: SalesFilters = {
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
    }

    // Load and process data
    let data = loadSalesData()

    // Apply search
    if (filters.search) {
      data = searchSales(data, filters.search)
    }

    // Apply filters
    data = filterSales(data, filters)

    // Apply sorting
    data = sortSales(data, filters.sortBy, filters.sortOrder)

    // Apply pagination (now returns totals as well)
    const result = paginateSales(data, filters.page, filters.limit)

    return NextResponse.json(result)
  } catch (error) {
    console.error("Error processing sales request:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
