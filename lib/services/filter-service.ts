import type { SaleTransaction, SalesFilters } from "@/lib/types"

export function filterSales(data: SaleTransaction[], filters: SalesFilters): SaleTransaction[] {
  return data.filter((item) => {
    // Customer Region filter
    if (filters.customerRegions && filters.customerRegions.length > 0) {
      if (!filters.customerRegions.includes(item.customerRegion)) return false
    }

    // Gender filter
    if (filters.genders && filters.genders.length > 0) {
      if (!filters.genders.includes(item.gender)) return false
    }

    // Age range filter
    if (filters.ageMin !== undefined && item.age < filters.ageMin) {
      return false
    }
    if (filters.ageMax !== undefined && item.age > filters.ageMax) {
      return false
    }

    // Product Category filter
    if (filters.productCategories && filters.productCategories.length > 0) {
      if (!filters.productCategories.includes(item.productCategory)) return false
    }

    // Tags filter (check if any tag matches)
    if (filters.tags && filters.tags.length > 0) {
      const hasMatchingTag = filters.tags.some((tag) => item.tags.includes(tag))
      if (!hasMatchingTag) return false
    }

    // Payment method filter
    if (filters.paymentMethods && filters.paymentMethods.length > 0) {
      if (!filters.paymentMethods.includes(item.paymentMethod)) return false
    }

    // Date range filter
    if (filters.dateStart) {
      const itemDate = new Date(item.date)
      const startDate = new Date(filters.dateStart)
      if (itemDate < startDate) return false
    }
    if (filters.dateEnd) {
      const itemDate = new Date(item.date)
      const endDate = new Date(filters.dateEnd)
      if (itemDate > endDate) return false
    }

    return true
  })
}
