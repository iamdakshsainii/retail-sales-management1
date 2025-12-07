"use client"

import { X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { SalesFilters } from "@/lib/types"

interface ActiveFiltersProps {
  filters: SalesFilters
  onRemoveFilter: (key: keyof SalesFilters, value?: string) => void
  onClearAll: () => void
}

export function ActiveFilters({ filters, onRemoveFilter, onClearAll }: ActiveFiltersProps) {
  const activeFilters: { key: keyof SalesFilters; label: string; value?: string }[] = []

  if (filters.search) {
    activeFilters.push({ key: "search", label: `Search: "${filters.search}"` })
  }

  filters.regions?.forEach((r) => {
    activeFilters.push({ key: "regions", label: `Region: ${r}`, value: r })
  })

  filters.genders?.forEach((g) => {
    activeFilters.push({ key: "genders", label: `Gender: ${g}`, value: g })
  })

  if (filters.ageMin !== undefined || filters.ageMax !== undefined) {
    activeFilters.push({
      key: "ageMin",
      label: `Age: ${filters.ageMin || 18} - ${filters.ageMax || 70}`,
    })
  }

  filters.categories?.forEach((c) => {
    activeFilters.push({ key: "categories", label: `Category: ${c}`, value: c })
  })

  filters.tags?.forEach((t) => {
    activeFilters.push({ key: "tags", label: `Tag: ${t}`, value: t })
  })

  filters.paymentMethods?.forEach((p) => {
    activeFilters.push({ key: "paymentMethods", label: `Payment: ${p}`, value: p })
  })

  if (filters.dateStart || filters.dateEnd) {
    activeFilters.push({
      key: "dateStart",
      label: `Date: ${filters.dateStart || "Start"} to ${filters.dateEnd || "End"}`,
    })
  }

  if (activeFilters.length === 0) {
    return null
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-muted-foreground">Active filters:</span>
      {activeFilters.map((filter, index) => (
        <Badge key={`${filter.key}-${filter.value || index}`} variant="secondary" className="gap-1 pr-1">
          {filter.label}
          <Button
            variant="ghost"
            size="sm"
            className="h-4 w-4 p-0 hover:bg-transparent"
            onClick={() => onRemoveFilter(filter.key, filter.value)}
          >
            <X className="h-3 w-3" />
            <span className="sr-only">Remove filter</span>
          </Button>
        </Badge>
      ))}
      <Button variant="ghost" size="sm" onClick={onClearAll} className="text-xs">
        Clear all
      </Button>
    </div>
  )
}
