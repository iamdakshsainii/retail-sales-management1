import salesData from "@/data/sales-data.json"
import type { SaleTransaction, FilterOptions } from "@/lib/types"

let cachedData: SaleTransaction[] | null = null

export function loadSalesData(): SaleTransaction[] {
  if (cachedData) return cachedData
  cachedData = salesData as SaleTransaction[]
  return cachedData
}

export function getFilterOptions(): FilterOptions {
  const data = loadSalesData()

  const customerRegions = [...new Set(data.map((item) => item.customerRegion))].sort()
  const genders = [...new Set(data.map((item) => item.gender))].sort()
  const productCategories = [...new Set(data.map((item) => item.productCategory))].sort()
  const tags = [...new Set(data.flatMap((item) => item.tags))].sort()
  const paymentMethods = [...new Set(data.map((item) => item.paymentMethod))].sort()

  return { customerRegions, genders, productCategories, tags, paymentMethods }
}
