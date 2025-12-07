export interface SaleTransaction {
  // Customer Fields
  transactionId: string
  customerId: string
  customerName: string
  phoneNumber: string
  gender: string
  age: number
  customerRegion: string
  customerType: string

  // Product Fields
  productId: string
  productName: string
  brand: string
  productCategory: string
  tags: string[]

  // Sales Fields
  quantity: number
  pricePerUnit: number
  discountPercentage: number
  totalAmount: number
  finalAmount: number

  // Operational Fields
  date: string
  paymentMethod: string
  orderStatus: string
  deliveryType: string
  storeId: string
  storeLocation: string
  salespersonId: string
  employeeName: string
}

export interface SalesFilters {
  search?: string
  customerRegions?: string[]
  genders?: string[]
  ageMin?: number
  ageMax?: number
  productCategories?: string[]
  tags?: string[]
  paymentMethods?: string[]
  dateStart?: string
  dateEnd?: string
  sortBy?: "date" | "quantity" | "customerName"
  sortOrder?: "asc" | "desc"
  page?: number
  limit?: number
}

export interface SalesResponse {
  data: SaleTransaction[]
  total: number
  page: number
  pages: number
  limit: number
  totalAmount: number
  totalDiscount: number
  totalQuantity: number
}

export interface FilterOptions {
  customerRegions: string[]
  genders: string[]
  productCategories: string[]
  tags: string[]
  paymentMethods: string[]
}
