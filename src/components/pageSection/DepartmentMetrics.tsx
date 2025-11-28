"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip
} from "@/components/ui/chart"
import Heading from "../_atoms/Heading"

export const description = "A bar chart"

const chartConfig = {
  employees: {
    label: "Employees",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export function DepartmentMetrics({ data }: { data: any }) {

  const chartData = data?.data.results.map((dept: any) => ({
    department: dept.name,
    employees: dept.employee_count,
  }))
  return (
    <Card className="col-span-2 h-[349px]">
      <CardHeader>
        <CardTitle>
          <Heading size="sm" alignment="left" as="h3" className="text-[22px] font-semibold">
            Departments Metrics
          </Heading>
        </CardTitle>
        {/* <CardDescription>January - June 2024</CardDescription> */}
      </CardHeader>
      <CardContent className="overflow-auto">
        <ChartContainer className="!h-[262px] max-md:min-h-[262px] w-full" config={chartConfig}>
          <BarChart
            barSize={chartData?.length > 10 ? 12 : 24}
            barCategoryGap={65}
            margin={{ top: 10, right: 0, left: 0, bottom: 5 }}
            className="w-full"
            accessibilityLayer
            data={chartData}>
            <CartesianGrid vertical={false} />
            <YAxis
              axisLine={false}
              ticks={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}
              domain={[0, 10]}
              label={{ value: "No of employees", angle: -90, position: "insideLeft", dy: 50 }}
            />
            <XAxis
              dataKey="department"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => chartData?.length > 10 ? value.slice(0, 3) : value.slice(0, 5)}
            // label={{ value: "Departments" }}

            />
            <ChartTooltip
              cursor={false}
              content={({ payload, label }) => {
                if (payload && payload.length) {
                  return (
                    <div className="bg-white p-2 shadow-md rounded-md">
                      <p className="font-semibold">{label}</p>
                      <p>{`${payload[0].name}: ${payload[0].value}`}</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="employees" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
