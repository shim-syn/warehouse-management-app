"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Cell } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Skeleton } from "@/components/ui/skeleton"
import type { OrderTimeSeriesData } from "@/lib/types/dashboard"

interface OrderChartProps {
  data: OrderTimeSeriesData[]
  loading?: boolean
  className?: string
}

const chartConfig = {
  orders: {
    label: "Orders",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export function OrderChart({ data, loading = false, className }: OrderChartProps) {
  // Vibrant color palette cycling through chart colors
  const colors = [
    "hsl(var(--chart-1))", // Syngenta Purple
    "hsl(var(--chart-2))", // Syngenta Green
    "hsl(var(--chart-3))", // Vibrant Magenta
    "hsl(var(--chart-4))", // Light Purple
    "hsl(var(--chart-5))", // Light Green
  ]

  const getBarColor = (index: number) => {
    return colors[index % colors.length]
  }

  if (loading) {
    return (
      <Card className={className}>
        <CardHeader>
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-64" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-[300px] w-full" />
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
        <ChartContainer config={chartConfig} className="h-[280px] w-full">
          <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 65 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-muted" />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              angle={-45}
              textAnchor="end"
              height={65}
              interval={0}
              tick={{ fontSize: 10 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}`}
            />
            <ChartTooltip
              cursor={{ fill: "hsl(var(--muted))" }}
              content={<ChartTooltipContent />}
            />
            <Bar
              dataKey="orders"
              radius={[6, 6, 0, 0]}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(index)} />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
