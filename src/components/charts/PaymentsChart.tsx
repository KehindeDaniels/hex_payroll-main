// src/components/charts/PaymentsChart.tsx
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip } from "@/components/ui/chart";
import Heading from "../_atoms/Heading";
import { Skeleton } from "../ui/skeleton";
import { Label, Pie, PieChart } from "recharts";
import { useMemo } from "react";

const chartConfig = {
  payment: { label: "Amount Paid" },
  Monthly: { label: "Monthly", color: "hsl(var(--chart-1))" },
  Weekly: { label: "Weekly", color: "hsl(var(--chart-2))" },
} satisfies ChartConfig;

export function PaymentsChart({
  payment,
  isFetching,
  totalAmount,
}: {
  payment?: { payment_schedule: string; count: number }[];
  isFetching: boolean;
  totalAmount: number;
}) {
  const monthly = payment?.find((d) => d.payment_schedule === "MONTHLY")?.count ?? 0;
  const weekly = payment?.find((d) => d.payment_schedule === "WEEKLY")?.count ?? 0;

  const chartData = useMemo(
    () => [
      { payment_type: "Salary", payments: monthly, fill: "hsla(270,100%,95%,1)" },
      { payment_type: "Incentives",  payments: weekly,  fill: "hsla(24,100%,55%,1)" },
    ],
    [monthly, weekly]
  );

  const totalPayments = useMemo(
    () => chartData.reduce((sum, item) => sum + item.payments, 0),
    [chartData]
  );

  // show blur when empty
  const isEmpty = !isFetching && totalPayments === 0;

  return (
    <Card className="relative flex flex-col">
      <div className={`${isEmpty ? "filter blur-sm mt-9" : ""}`}>
        {/* <CardHeader>
          <CardTitle>
            <Heading
              size="sm"
              alignment="left"
              as="h3"
              className="text-[22px] font-semibold"
            >
              Payment Schedule
            </Heading>
          </CardTitle>
        </CardHeader> */}

        <CardContent className="flex flex-col items-center justify-between gap-4 h-full">
          {isFetching ? (
            <Skeleton className="aspect-square min-h-[200px] max-w-[200px] w-[200px] rounded-full border-[20px] border-gray-200 bg-white" />
          ) : isEmpty ? (
            <div className="aspect-square min-h-[200px] max-w-[200px] w-[200px] rounded-full border-[40px] border-gray-200 bg-white" />
          ) : (
            <ChartContainer
              config={chartConfig}
              className="aspect-square min-h-[250px] max-w-[250px]"
            >
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={({ payload, label }) =>
                    payload?.length ? (
                      <div className="bg-white p-2 shadow-md rounded-md">
                        <p className="font-semibold">{label}</p>
                        <p>{`${payload[0].name}: ${payload[0].value}`}</p>
                      </div>
                    ) : null
                  }
                />
                <Pie
                  data={chartData}
                  dataKey="payments"
                  nameKey="payment_type"
                  innerRadius={60}
                  outerRadius={100}
                  strokeWidth={5}
                >
                  <Label
                    content={({ viewBox }) =>
                      viewBox && "cx" in viewBox && "cy" in viewBox ? (
                        <text
                          x={viewBox.cx}
                          y={viewBox.cy}
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          <tspan
                            x={viewBox.cx}
                            y={viewBox.cy}
                            className="text-xl font-semibold"
                          >
                            ₦{totalAmount.toLocaleString()}
                          </tspan>
                          <tspan
                            x={viewBox.cx}
                            y={(viewBox.cy ?? 0) + 24}
                            className="fill-muted-foreground"
                          >
                            Amount paid
                          </tspan>
                        </text>
                      ) : null
                    }
                  />
                </Pie>
              </PieChart>
            </ChartContainer>
          )}
        </CardContent>
      </div>

      {/* Legend only shows when there are payments */}
        <div className={`${isEmpty ? "filter blur-sm flex w-full justify-center gap-8 mt-4 " : "flex w-full justify-center gap-8 mt-4"}`} >
          {chartData.map((d) => (
            <div key={d.payment_type} className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: d.fill }}
              />
              <div className="flex flex-col">
                <span className="text-base">
                  {totalPayments === 0
                    ? 0
                    : ((d.payments / totalPayments) * 100).toFixed(0)}
                  %
                </span>
                <span className="text-[12px] text-[#929292]">
                  {d.payment_type}
                </span>
              </div>
            </div>
          ))}
        </div>
{/* 
      // Overlay message stays sharp *
      {isEmpty && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-gray-400 text-lg font-medium">
            No data available
          </span>
        </div>
      )} */}
    </Card>
  );
}
