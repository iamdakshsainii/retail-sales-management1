import type { SaleTransaction } from "@/lib/types"

export interface PaginationResult {
  data: SaleTransaction[]
  total: number
  page: number
  pages: number
  limit: number
  totalAmount: number
  totalDiscount: number
  totalQuantity: number
}

export function paginateSales(allData: SaleTransaction[], page = 1, limit = 10): PaginationResult {
  const validPage = Math.max(1, page)
  const validLimit = Math.max(1, Math.min(100, limit))

  const total = allData.length
  const pages = Math.ceil(total / validLimit)
  const actualPage = Math.min(validPage, Math.max(1, pages))

  const skip = (actualPage - 1) * validLimit
  const paginatedData = allData.slice(skip, skip + validLimit)

  // Calculate totals from ALL filtered data (not just paginated)
  const totalAmount = allData.reduce((sum, item) => sum + item.totalAmount, 0)
  const totalDiscount = allData.reduce((sum, item) => {
    const discountAmount = item.totalAmount - item.finalAmount
    return sum + discountAmount
  }, 0)
  const totalQuantity = allData.reduce((sum, item) => sum + item.quantity, 0)

  return {
    data: paginatedData,
    total,
    page: actualPage,
    pages,
    limit: validLimit,
    totalAmount,
    totalDiscount,
    totalQuantity,
  }
}
