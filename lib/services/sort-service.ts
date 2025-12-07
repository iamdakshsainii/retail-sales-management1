import type { SaleTransaction, SalesFilters } from "@/lib/types"

export function sortSales(
  data: SaleTransaction[],
  sortBy: SalesFilters["sortBy"] = "date",
  sortOrder: SalesFilters["sortOrder"] = "desc",
): SaleTransaction[] {
  const sorted = [...data]

  sorted.sort((a, b) => {
    let comparison = 0

    switch (sortBy) {
      case "date":
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime()
        break
      case "quantity":
        comparison = a.quantity - b.quantity
        break
      case "customerName":
        comparison = a.customerName.localeCompare(b.customerName)
        break
      default:
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime()
    }

    return sortOrder === "asc" ? comparison : -comparison
  })

  return sorted
}
