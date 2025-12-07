"use client"
import { ChevronDown, Calendar, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import type { SalesFilters, FilterOptions } from "@/lib/types"

interface FilterDropdownsProps {
  filters: SalesFilters
  options: FilterOptions | undefined
  onFilterChange: (filters: Partial<SalesFilters>) => void
}

export function FilterDropdowns({ filters, options, onFilterChange }: FilterDropdownsProps) {
  const handleMultiSelect = (key: keyof SalesFilters, value: string, checked: boolean) => {
    const currentValues = (filters[key] as string[]) || []
    const newValues = checked ? [...currentValues, value] : currentValues.filter((v) => v !== value)
    onFilterChange({ [key]: newValues.length > 0 ? newValues : undefined })
  }

  const hasActiveFilters =
    (filters.customerRegions && filters.customerRegions.length > 0) ||
    (filters.genders && filters.genders.length > 0) ||
    (filters.productCategories && filters.productCategories.length > 0) ||
    (filters.tags && filters.tags.length > 0) ||
    (filters.paymentMethods && filters.paymentMethods.length > 0) ||
    filters.ageMin !== undefined ||
    filters.ageMax !== undefined ||
    filters.dateStart !== undefined ||
    filters.dateEnd !== undefined

  const clearAllFilters = () => {
    onFilterChange({
      customerRegions: undefined,
      genders: undefined,
      productCategories: undefined,
      tags: undefined,
      paymentMethods: undefined,
      ageMin: undefined,
      ageMax: undefined,
      dateStart: undefined,
      dateEnd: undefined,
    })
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Customer Region */}
      <FilterDropdown
        label="Customer Region"
        values={filters.customerRegions || []}
        options={options?.customerRegions || []}
        onToggle={(value, checked) => handleMultiSelect("customerRegions", value, checked)}
      />

      {/* Gender */}
      <FilterDropdown
        label="Gender"
        values={filters.genders || []}
        options={options?.genders || []}
        onToggle={(value, checked) => handleMultiSelect("genders", value, checked)}
      />

      {/* Age Range */}
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm" className="h-8 gap-1 bg-background border-border">
            Age Range
            {(filters.ageMin || filters.ageMax) && (
              <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs font-normal">
                {filters.ageMin || 0}-{filters.ageMax || 100}
              </Badge>
            )}
            <ChevronDown className="h-3.5 w-3.5 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-56" align="start">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Label className="w-10 text-xs">Min</Label>
              <Input
                type="number"
                placeholder="18"
                value={filters.ageMin || ""}
                onChange={(e) => onFilterChange({ ageMin: e.target.value ? Number(e.target.value) : undefined })}
                className="h-8"
              />
            </div>
            <div className="flex items-center gap-2">
              <Label className="w-10 text-xs">Max</Label>
              <Input
                type="number"
                placeholder="100"
                value={filters.ageMax || ""}
                onChange={(e) => onFilterChange({ ageMax: e.target.value ? Number(e.target.value) : undefined })}
                className="h-8"
              />
            </div>
          </div>
        </PopoverContent>
      </Popover>

      {/* Product Category */}
      <FilterDropdown
        label="Product Category"
        values={filters.productCategories || []}
        options={options?.productCategories || []}
        onToggle={(value, checked) => handleMultiSelect("productCategories", value, checked)}
      />

      {/* Tags */}
      <FilterDropdown
        label="Tags"
        values={filters.tags || []}
        options={options?.tags || []}
        onToggle={(value, checked) => handleMultiSelect("tags", value, checked)}
      />

      {/* Payment Method */}
      <FilterDropdown
        label="Payment Method"
        values={filters.paymentMethods || []}
        options={options?.paymentMethods || []}
        onToggle={(value, checked) => handleMultiSelect("paymentMethods", value, checked)}
      />

      {/* Date Range */}
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm" className="h-8 gap-1 bg-background border-border">
            <Calendar className="h-3.5 w-3.5" />
            Date
            {(filters.dateStart || filters.dateEnd) && (
              <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs font-normal">
                1
              </Badge>
            )}
            <ChevronDown className="h-3.5 w-3.5 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64" align="start">
          <div className="space-y-3">
            <div className="space-y-1">
              <Label className="text-xs">From</Label>
              <Input
                type="date"
                value={filters.dateStart || ""}
                onChange={(e) => onFilterChange({ dateStart: e.target.value || undefined })}
                className="h-8"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">To</Label>
              <Input
                type="date"
                value={filters.dateEnd || ""}
                onChange={(e) => onFilterChange({ dateEnd: e.target.value || undefined })}
                className="h-8"
              />
            </div>
          </div>
        </PopoverContent>
      </Popover>

      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          className="h-8 gap-1 text-muted-foreground hover:text-foreground"
          onClick={clearAllFilters}
        >
          <X className="h-3.5 w-3.5" />
          Clear
        </Button>
      )}
    </div>
  )
}

interface FilterDropdownProps {
  label: string
  values: string[]
  options: string[]
  onToggle: (value: string, checked: boolean) => void
}

function FilterDropdown({ label, values, options, onToggle }: FilterDropdownProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="h-8 gap-1 bg-background border-border">
          {label}
          {values.length > 0 && (
            <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs font-normal">
              {values.length}
            </Badge>
          )}
          <ChevronDown className="h-3.5 w-3.5 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-48" align="start">
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {options.map((option) => (
            <div key={option} className="flex items-center space-x-2">
              <Checkbox
                id={`${label}-${option}`}
                checked={values.includes(option)}
                onCheckedChange={(checked) => onToggle(option, checked as boolean)}
              />
              <Label htmlFor={`${label}-${option}`} className="text-sm font-normal cursor-pointer flex-1">
                {option}
              </Label>
            </div>
          ))}
          {options.length === 0 && <p className="text-sm text-muted-foreground py-2">No options available</p>}
        </div>
      </PopoverContent>
    </Popover>
  )
}
