import type { SaleTransaction } from "@/lib/types"

export function searchSales(data: SaleTransaction[], searchTerm: string): SaleTransaction[] {
  if (!searchTerm || searchTerm.trim() === "") {
    return data
  }

  const normalizedSearch = searchTerm.toLowerCase().trim()

  return data.filter((item) => {
    // Search on Customer Name (case-insensitive)
    const customerMatch = item.customerName.toLowerCase().includes(normalizedSearch)
    // Search on Phone Number (case-insensitive)
    const phoneMatch = item.phoneNumber.toLowerCase().includes(normalizedSearch)

    return customerMatch || phoneMatch
  })
}
