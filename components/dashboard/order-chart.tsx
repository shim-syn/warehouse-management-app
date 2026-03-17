"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Skeleton } from "@/components/ui/skeleton"
import type { OrderTimeSeriesData } from "@/lib/types/dashboard"
import { cn } from "@/lib/utils"

interface OrderChartProps {
  data: OrderTimeSeriesData[]
  loading?: boolean
  className?: string
}

export function OrderChart({ data, loading = false, className }: OrderChartProps) {
  if (loading) {
    return (
      <Card className={className}>
        <CardHeader>
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-64" />
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  const totalOrders = data.reduce((sum, item) => sum + item.orders, 0)
  const dateRange = data.length > 0
    ? `${data[0].date} - ${data[data.length - 1].date}`
    : ''

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Orders Over Time</CardTitle>
        <CardDescription className="text-xs">
          {totalOrders} orders placed from {dateRange}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs font-medium">Date</TableHead>
                <TableHead className="text-xs font-medium text-right">Orders</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={2} className="text-center text-muted-foreground">
                    No orders found
                  </TableCell>
                </TableRow>
              ) : (
                data.map((item) => (
                  <TableRow key={item.date} className="hover:bg-muted/50">
                    <TableCell className="text-sm">{item.date}</TableCell>
                    <TableCell className={cn(
                      "text-sm text-right font-medium",
                      item.orders === 0 && "text-muted-foreground"
                    )}>
                      {item.orders}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
      <CardFooter className="text-xs text-muted-foreground">
        Showing {data.length} {data.length === 1 ? 'entry' : 'entries'} • Total: {totalOrders} orders
      </CardFooter>
    </Card>
  )
}
