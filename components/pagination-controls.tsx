"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface PaginationControlsProps {
  page: number
  pages: number
  onPageChange: (page: number) => void
}

export function PaginationControls({ page, pages, onPageChange }: PaginationControlsProps) {
  // Generate page numbers to show
  const getPageNumbers = () => {
    const pageNumbers: (number | "ellipsis")[] = []

    if (pages <= 6) {
      // Show all pages if 6 or fewer
      for (let i = 1; i <= pages; i++) {
        pageNumbers.push(i)
      }
    } else {
      // Always show first page
      pageNumbers.push(1)

      if (page > 3) {
        pageNumbers.push("ellipsis")
      }

      // Show pages around current
      for (let i = Math.max(2, page - 1); i <= Math.min(pages - 1, page + 1); i++) {
        pageNumbers.push(i)
      }

      if (page < pages - 2) {
        pageNumbers.push("ellipsis")
      }

      // Always show last page
      if (pages > 1) {
        pageNumbers.push(pages)
      }
    }

    return pageNumbers
  }

  if (pages <= 1) return null

  return (
    <div className="flex items-center gap-1 py-4">
      {getPageNumbers().map((pageNum, index) =>
        pageNum === "ellipsis" ? (
          <span key={`ellipsis-${index}`} className="px-2 text-muted-foreground">
            ...
          </span>
        ) : (
          <Button
            key={pageNum}
            variant={page === pageNum ? "default" : "ghost"}
            size="sm"
            className={cn("h-8 w-8 p-0", page === pageNum && "bg-primary text-primary-foreground")}
            onClick={() => onPageChange(pageNum)}
          >
            {pageNum}
          </Button>
        ),
      )}
    </div>
  )
}
