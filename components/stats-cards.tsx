"use client"

import { Info } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

interface StatsCardsProps {
  totalUnits: number
  totalAmount: number
  totalDiscount: number
  totalRecords: number
  isLoading?: boolean
}

export function StatsCards({ totalUnits, totalAmount, totalDiscount, totalRecords, isLoading }: StatsCardsProps) {
  if (isLoading) {
    return (
      <div className="flex items-center gap-4">
        <Skeleton className="h-12 w-32" />
        <Skeleton className="h-12 w-40" />
        <Skeleton className="h-12 w-40" />
      </div>
    )
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="flex flex-wrap items-center gap-4 text-sm">
      <div className="flex items-center gap-1.5 px-3 py-2 bg-muted/50 rounded-md">
        <span className="text-muted-foreground">Total units sold</span>
        <Info className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="font-semibold ml-1">{totalUnits}</span>
      </div>

      <div className="flex items-center gap-1.5 px-3 py-2 bg-muted/50 rounded-md">
        <span className="text-muted-foreground">Total Amount</span>
        <Info className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="font-semibold ml-1">{formatCurrency(totalAmount)}</span>
        <span className="text-muted-foreground text-xs">({totalRecords} SRs)</span>
      </div>

      <div className="flex items-center gap-1.5 px-3 py-2 bg-muted/50 rounded-md">
        <span className="text-muted-foreground">Total Discount</span>
        <Info className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="font-semibold ml-1">{formatCurrency(totalDiscount)}</span>
        <span className="text-muted-foreground text-xs">({totalRecords} SRs)</span>
      </div>
    </div>
  )
}
