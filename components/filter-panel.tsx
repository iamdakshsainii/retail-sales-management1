"use client"

import type React from "react"

import { useState } from "react"
import { Filter, ChevronDown, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import type { SalesFilters, FilterOptions } from "@/lib/types"

interface FilterPanelProps {
  filters: SalesFilters
  options: FilterOptions | undefined
  onFilterChange: (filters: Partial<SalesFilters>) => void
  onClearFilters: () => void
  isLoading?: boolean
}

export function FilterPanel({ filters, options, onFilterChange, onClearFilters, isLoading }: FilterPanelProps) {
  const [open, setOpen] = useState(false)

  const activeFilterCount = [
    filters.regions?.length,
    filters.genders?.length,
    filters.categories?.length,
    filters.tags?.length,
    filters.paymentMethods?.length,
    filters.ageMin !== undefined || filters.ageMax !== undefined ? 1 : 0,
    filters.dateStart || filters.dateEnd ? 1 : 0,
  ]
    .filter(Boolean)
    .reduce((a, b) => (a || 0) + (typeof b === "number" ? b : 0), 0)

  const handleMultiSelect = (key: keyof SalesFilters, value: string, checked: boolean) => {
    const currentValues = (filters[key] as string[]) || []
    const newValues = checked ? [...currentValues, value] : currentValues.filter((v) => v !== value)
    onFilterChange({ [key]: newValues })
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" className="gap-2 bg-transparent">
          <Filter className="h-4 w-4" />
          Filters
          {activeFilterCount > 0 && (
            <Badge variant="secondary" className="ml-1">
              {activeFilterCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Filter Transactions</SheetTitle>
          <SheetDescription>Apply filters to narrow down your search results.</SheetDescription>
        </SheetHeader>

        <div className="py-6 space-y-6">
          {/* Region Filter */}
          <FilterSection title="Region">
            <div className="grid grid-cols-2 gap-2">
              {options?.regions.map((region) => (
                <div key={region} className="flex items-center space-x-2">
                  <Checkbox
                    id={`region-${region}`}
                    checked={filters.regions?.includes(region)}
                    onCheckedChange={(checked) => handleMultiSelect("regions", region, checked as boolean)}
                  />
                  <Label htmlFor={`region-${region}`} className="text-sm font-normal">
                    {region}
                  </Label>
                </div>
              ))}
            </div>
          </FilterSection>

          {/* Gender Filter */}
          <FilterSection title="Gender">
            <div className="flex gap-4">
              {options?.genders.map((gender) => (
                <div key={gender} className="flex items-center space-x-2">
                  <Checkbox
                    id={`gender-${gender}`}
                    checked={filters.genders?.includes(gender)}
                    onCheckedChange={(checked) => handleMultiSelect("genders", gender, checked as boolean)}
                  />
                  <Label htmlFor={`gender-${gender}`} className="text-sm font-normal">
                    {gender}
                  </Label>
                </div>
              ))}
            </div>
          </FilterSection>

          {/* Age Range Filter */}
          <FilterSection title="Age Range">
            <div className="space-y-4">
              <Slider
                value={[filters.ageMin || 18, filters.ageMax || 60]}
                min={18}
                max={70}
                step={1}
                onValueChange={([min, max]) => {
                  onFilterChange({ ageMin: min, ageMax: max })
                }}
              />
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  placeholder="Min"
                  value={filters.ageMin || ""}
                  onChange={(e) =>
                    onFilterChange({ ageMin: e.target.value ? Number.parseInt(e.target.value) : undefined })
                  }
                  className="w-20"
                />
                <span className="text-muted-foreground">to</span>
                <Input
                  type="number"
                  placeholder="Max"
                  value={filters.ageMax || ""}
                  onChange={(e) =>
                    onFilterChange({ ageMax: e.target.value ? Number.parseInt(e.target.value) : undefined })
                  }
                  className="w-20"
                />
              </div>
            </div>
          </FilterSection>

          {/* Category Filter */}
          <FilterSection title="Category">
            <div className="grid grid-cols-2 gap-2">
              {options?.categories.map((category) => (
                <div key={category} className="flex items-center space-x-2">
                  <Checkbox
                    id={`category-${category}`}
                    checked={filters.categories?.includes(category)}
                    onCheckedChange={(checked) => handleMultiSelect("categories", category, checked as boolean)}
                  />
                  <Label htmlFor={`category-${category}`} className="text-sm font-normal">
                    {category}
                  </Label>
                </div>
              ))}
            </div>
          </FilterSection>

          {/* Tags Filter */}
          <FilterSection title="Tags">
            <div className="flex flex-wrap gap-2">
              {options?.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant={filters.tags?.includes(tag) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => handleMultiSelect("tags", tag, !filters.tags?.includes(tag))}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </FilterSection>

          {/* Payment Method Filter */}
          <FilterSection title="Payment Method">
            <div className="grid grid-cols-2 gap-2">
              {options?.paymentMethods.map((method) => (
                <div key={method} className="flex items-center space-x-2">
                  <Checkbox
                    id={`payment-${method}`}
                    checked={filters.paymentMethods?.includes(method)}
                    onCheckedChange={(checked) => handleMultiSelect("paymentMethods", method, checked as boolean)}
                  />
                  <Label htmlFor={`payment-${method}`} className="text-sm font-normal">
                    {method}
                  </Label>
                </div>
              ))}
            </div>
          </FilterSection>

          {/* Date Range Filter */}
          <FilterSection title="Date Range">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label htmlFor="dateStart" className="w-12 text-sm">
                  From
                </Label>
                <Input
                  id="dateStart"
                  type="date"
                  value={filters.dateStart || ""}
                  onChange={(e) => onFilterChange({ dateStart: e.target.value || undefined })}
                />
              </div>
              <div className="flex items-center gap-2">
                <Label htmlFor="dateEnd" className="w-12 text-sm">
                  To
                </Label>
                <Input
                  id="dateEnd"
                  type="date"
                  value={filters.dateEnd || ""}
                  onChange={(e) => onFilterChange({ dateEnd: e.target.value || undefined })}
                />
              </div>
            </div>
          </FilterSection>
        </div>

        <SheetFooter>
          <Button variant="outline" onClick={onClearFilters} className="w-full bg-transparent">
            <X className="h-4 w-4 mr-2" />
            Clear All Filters
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-sm font-medium hover:underline">
        {title}
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-2">{children}</CollapsibleContent>
    </Collapsible>
  )
}
