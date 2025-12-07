"use client"

import { Suspense } from "react"
import { SearchBar } from "./search-bar"
import { FilterDropdowns } from "./filter-dropdowns"
import { SortingDropdown } from "./sorting-dropdown"
import { SalesTable } from "./sales-table"
import { PaginationControls } from "./pagination-controls"
import { StatsCards } from "./stats-cards"
import { useSalesData, useFilterOptions } from "@/hooks/use-sales-data"
import { useUrlFilters } from "@/hooks/use-url-filters"

function SalesDashboardContent() {
  const { filters, updateFilters } = useUrlFilters()
  const { data, isLoading, isError } = useSalesData(filters)
  const { options, isLoading: optionsLoading } = useFilterOptions()

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <h3 className="text-lg font-semibold text-destructive">Error loading data</h3>
        <p className="text-muted-foreground mt-1">Please try refreshing the page.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Header with Title and Search */}
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-xl font-semibold">Sales Management System</h1>
        <SearchBar value={filters.search} onSearch={(search) => updateFilters({ search: search || undefined })} />
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <FilterDropdowns filters={filters} options={options} onFilterChange={updateFilters} />
        <SortingDropdown
          sortBy={filters.sortBy}
          sortOrder={filters.sortOrder}
          onSortChange={(sortBy, sortOrder) => updateFilters({ sortBy, sortOrder })}
        />
      </div>

      {/* Stats Cards */}
      <StatsCards
        totalUnits={data?.totalQuantity || 0}
        totalAmount={data?.totalAmount || 0}
        totalDiscount={data?.totalDiscount || 0}
        totalRecords={data?.total || 0}
        isLoading={isLoading}
      />

      {/* Data Table */}
      <SalesTable data={data?.data || []} isLoading={isLoading} />

      {/* Pagination */}
      {data && data.pages > 1 && (
        <PaginationControls page={data.page} pages={data.pages} onPageChange={(page) => updateFilters({ page })} />
      )}
    </div>
  )
}

export function SalesDashboard() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading dashboard...</div>}>
      <SalesDashboardContent />
    </Suspense>
  )
}
