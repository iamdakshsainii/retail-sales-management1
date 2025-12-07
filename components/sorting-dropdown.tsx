"use client"

import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { SalesFilters } from "@/lib/types"

interface SortingDropdownProps {
  sortBy: SalesFilters["sortBy"]
  sortOrder: SalesFilters["sortOrder"]
  onSortChange: (sortBy: SalesFilters["sortBy"], sortOrder: SalesFilters["sortOrder"]) => void
}

const sortOptions = [
  { value: "customerName-asc", label: "Customer Name (A-Z)" },
  { value: "customerName-desc", label: "Customer Name (Z-A)" },
  { value: "date-desc", label: "Date (Newest First)" },
  { value: "date-asc", label: "Date (Oldest First)" },
  { value: "quantity-desc", label: "Quantity (High to Low)" },
  { value: "quantity-asc", label: "Quantity (Low to High)" },
] as const

export function SortingDropdown({ sortBy = "date", sortOrder = "desc", onSortChange }: SortingDropdownProps) {
  const currentValue = `${sortBy}-${sortOrder}`
  const currentLabel = sortOptions.find((o) => o.value === currentValue)?.label || "Date (Newest First)"

  const handleChange = (value: string) => {
    const [newSortBy, newSortOrder] = value.split("-") as [SalesFilters["sortBy"], SalesFilters["sortOrder"]]
    onSortChange(newSortBy, newSortOrder)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="h-8 gap-1 bg-background border-border">
          Sort by: {currentLabel}
          <ChevronDown className="h-3.5 w-3.5 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuRadioGroup value={currentValue} onValueChange={handleChange}>
          {sortOptions.map((option) => (
            <DropdownMenuRadioItem key={option.value} value={option.value}>
              {option.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
