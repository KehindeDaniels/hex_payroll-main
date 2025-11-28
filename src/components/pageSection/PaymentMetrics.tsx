"use client";
import React from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import Heading from "../_atoms/Heading";
import { ChartConfig, ChartContainer, ChartTooltip } from "../ui/chart";

const PaymentMetrics = ({ data }: { data: any[] | undefined }) => {
  // Determine empty state
  const isEmpty = !data || data.length === 0;

  const chartConfig = {
    JobApplicants: {
      label: "% payment by departments",
      color: "hsl(var(--chart-1))",
    },
  } satisfies ChartConfig;

  const chartData = data?.map((dept: any) => ({
    department: dept.department,
    percentage: dept.percentage,
  }));

  return (
    <div className="relative col-span-2 w-full rounded-lg border-[1px] border-[#1B1F2326] px-[22px] py-5 flex flex-col justify-between gap-5">
      {/* Only blur the header and chart area when empty */}
      <div className={isEmpty ? "filter blur-sm" : ""}>
        <Heading
          size="sm"
          alignment="left"
          as="h3"
          className="text-[22px] font-semibold mb-2"
        >
          % Payment by Departments
        </Heading>

        <ChartContainer
          className="!h-[300px] max-md:min-h-[262px] w-full"
          config={chartConfig}
        >
          <BarChart
            data={chartData}
            barSize={chartData && chartData.length > 10 ? 12 : 24}
            barCategoryGap={65}
            margin={{ top: 10, right: 0, left: 0, bottom: 5 }}
            className="w-full"
          >
            <CartesianGrid vertical={false} />
            <YAxis
              axisLine={false}
              ticks={[0, 20, 40, 60, 80, 100]}
              domain={[0, 100]}
              label={{
                value: "Percentage (%)",
                angle: -90,
                position: "insideLeft",
                dy: 50,
              }}
            />
            <XAxis
              dataKey="department"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) =>
                chartData && chartData.length > 10
                  ? value.slice(0, 3)
                  : value.slice(0, 5)
              }
            />
            <ChartTooltip
              cursor={false}
              content={({ payload, label }) => {
                if (payload && payload.length) {
                  return (
                    <div className="bg-white p-2 shadow-md rounded-md">
                      <p className="font-semibold">{label}</p>
                      <p>
                        {`${payload[0].name}: ${payload[0].value}`}
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="percentage" radius={4} />
          </BarChart>
        </ChartContainer>
      </div>

      {/* Overlay message when data is empty */}
      {isEmpty && (
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none ">
          <p className="text-gray-600 text-lg font-medium text-center px-4 w-[464px] ">
            Your payment by department will show here once you have added employee and made payments.
          </p>
        </div>
      )}
    </div>
  );
};

export default PaymentMetrics;
