"use client";
import React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";
import Heading from "../_atoms/Heading";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "../ui/chart";

const EmployeeMetrics = ({ data }: { data?: any[] }) => {
  const isEmpty = !data || data.length === 0;

  const chartConfig = {
    amount: {
      label: "Amount",
      color: "hsla(243, 75%, 59%, 1)",
    },
  } satisfies ChartConfig;

  return (
    // Outer wrapper must be relative so the overlay can absolutely position itself
    <div className="relative col-span-2 w-full rounded-[10px] border-[1px]  border-[#E4E4E7] px-[22px] py-2 flex flex-col justify-between gap-5">
      
      {/* Blur wrapper when empty */}
      <div className={isEmpty ? "filter blur-sm rounded-[10px] border-[1px]  border-[#E4E4E7]" : ""}>
        <Heading
          size="sm"
          alignment="left"
          as="h3"
          className="text-[22px] font-semibold"
        >
          Salary Growth
        </Heading>

        {/* Always render chart container with safe fallback */}
        <ChartContainer
          className="!h-[300px] max-md:min-h-[229px] w-full mt-9"
          config={chartConfig}
        >
          <AreaChart
            accessibilityLayer
            data={data ?? []}
            margin={{ left: 12, right: 12 }}
          >
            <CartesianGrid vertical={false} />
            <YAxis
              axisLine={false}
              tickLine={false}
              tickMargin={8}
              label={{ value: "NGN", angle: -90, position: "insideLeft", dy: 40 }}
            />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(val) => val.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Area
              dataKey="amount"
              type="natural"
              fill="#EEF2FF"
              fillOpacity={0.4}
              stroke="#4F46E5"
            />
          </AreaChart>
        </ChartContainer>
      </div>

      {/* Sharp overlay message with frosted-glass backing */}
      {isEmpty && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/40 backdrop-blur-sm pointer-events-none">
          <span className="text-gray-600 text-lg font-medium text-center px-4">
            Your salary growth will appear here once you start making payments.
          </span>
        </div>
      )}
    </div>
  );
};

export default EmployeeMetrics;
