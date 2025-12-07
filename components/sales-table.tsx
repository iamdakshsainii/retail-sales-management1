"use client"

import { Copy, Package } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import type { SaleTransaction } from "@/lib/types"

interface SalesTableProps {
  data: SaleTransaction[]
  isLoading?: boolean
}

export function SalesTable({ data, isLoading }: SalesTableProps) {
  if (isLoading) {
    return <TableSkeleton />
  }

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center border rounded-lg bg-card">
        <Package className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold">No transactions found</h3>
        <p className="text-muted-foreground mt-1">Try adjusting your search or filter criteria.</p>
      </div>
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "2-digit",
    })
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="rounded-lg border overflow-hidden bg-card">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/30 hover:bg-muted/30">
            <TableHead className="font-medium">Transaction ID</TableHead>
            <TableHead className="font-medium">Date</TableHead>
            <TableHead className="font-medium">Customer ID</TableHead>
            <TableHead className="font-medium">Customer name</TableHead>
            <TableHead className="font-medium">Phone Number</TableHead>
            <TableHead className="font-medium">Gender</TableHead>
            <TableHead className="font-medium">Age</TableHead>
            <TableHead className="font-medium">Product Category</TableHead>
            <TableHead className="font-medium">Quantity</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((transaction) => (
            <TableRow key={transaction.transactionId} className="hover:bg-muted/20">
              <TableCell className="font-mono text-sm">{transaction.transactionId}</TableCell>
              <TableCell className="text-sm">{formatDate(transaction.date)}</TableCell>
              <TableCell className="text-sm">{transaction.customerId}</TableCell>
              <TableCell className="text-sm font-medium">{transaction.customerName}</TableCell>
              <TableCell className="text-sm">
                <div className="flex items-center gap-1">
                  {transaction.phoneNumber}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => copyToClipboard(transaction.phoneNumber)}
                  >
                    <Copy className="h-3 w-3 text-muted-foreground" />
                  </Button>
                </div>
              </TableCell>
              <TableCell className="text-sm">{transaction.gender}</TableCell>
              <TableCell className="text-sm">{transaction.age}</TableCell>
              <TableCell className="text-sm">{transaction.productCategory}</TableCell>
              <TableCell className="text-sm font-medium">{String(transaction.quantity).padStart(2, "0")}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function TableSkeleton() {
  return (
    <div className="rounded-lg border overflow-hidden bg-card">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/30">
            <TableHead>Transaction ID</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Customer ID</TableHead>
            <TableHead>Customer name</TableHead>
            <TableHead>Phone Number</TableHead>
            <TableHead>Gender</TableHead>
            <TableHead>Age</TableHead>
            <TableHead>Product Category</TableHead>
            <TableHead>Quantity</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: 10 }).map((_, i) => (
            <TableRow key={i}>
              <TableCell>
                <Skeleton className="h-4 w-16" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-24" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-20" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-28" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-32" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-14" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-8" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-20" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-8" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
