"use client";

import { Label, Pie, PieChart } from "recharts";
import { EmployeeResponse } from "@/app/types";
import { Card, CardContent } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
} from "@/components/ui/chart";
import { useMemo } from "react";
import { Skeleton } from "../ui/skeleton";

const chartConfig = {
  employees: { label: "Employees" },
  Remote: { label: "Hybrid", color: "hsl(var(--chart-1))" },
  Onsite: { label: "Onsite", color: "hsl(var(--chart-2))" },
  Hybrid: { label: "Remote", color: "hsl(var(--chart-3))" },
} satisfies ChartConfig;

export function WorkingFormatChart({
  employees,
  data,
  isFetching,
  flow,
}: {
  employees?: EmployeeResponse[];
  data?: { work_mode: string; count: number }[];
  isFetching: boolean;
  flow?: "row" | "column";
}) {
  // derive counts either from `employees` or from `data`
  const hybrid = employees
    ? employees.filter((e) => e.work_mode === "HYBRID").length
    : data?.find((d) => d.work_mode === "HYBRID")?.count || 0;
  const remote = employees
    ? employees.filter((e) => e.work_mode === "REMOTE").length
    : data?.find((d) => d.work_mode === "REMOTE")?.count || 0;
  const onsite = employees
    ? employees.filter((e) => e.work_mode === "ONSITE").length
    : data?.find((d) => d.work_mode === "ONSITE")?.count || 0;

  const chartData = useMemo(
    () => [
      {
        work_mode: "Full Time",
        employees: hybrid,
        fill: "hsla(24, 100%, 55%, 1)",
      },
      {
        work_mode: "Part Time",
        employees: remote,
        fill: "#00bfc5",
      },
      { work_mode: "Internship", employees: onsite, fill: "hsla(0, 0%, 0%, 1)" },
    ],
    [hybrid, remote, onsite]
  );

  const emptyData = [{ work_mode: "", totalEmployees: 0 }];
  const totalEmployees = useMemo(
    () => chartData.reduce((sum, item) => sum + item.employees, 0),
    [chartData]
  );
  // card is “empty” when not fetching and there are zero employees
  const isEmpty = !isFetching && totalEmployees === 0;

  return (
    <Card
      className={`relative flex items-center ${
        flow === "row" ? "flex-row" : "flex-col"
      } `}
    >
      {/* Content wrapper that gets blurred when empty */}
      <div
        className={`${
          isEmpty && flow !== "row" ? "filter blur-sm mt-6" : ""
        } flex-1`}
      >
        <CardContent
          className={`p-2 flex ${
            flow === "row" ? "flex-row" : "flex-col"
          } items-center justify-center `}
        >
          {isFetching ? (
            <Skeleton className="mr-7 aspect-square min-h-[200px] max-w-[200px] w-[200px] rounded-full border-[20px] xl:border-[40px] border-gray-200 bg-white" />
          ) : isEmpty ? (
            <div className="mr-7 aspect-square min-h-[200px] max-w-[200px] w-[200px] rounded-full border-[20px] xl:border-[40px] border-gray-200 bg-white" />
          ) : (
            <ChartContainer
              config={chartConfig}
              className="aspect-square min-h-[200px] xl:min-h-[250px] max-w-[250px]"
            >
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={({ payload, label }) =>
                    payload && payload.length ? (
                      <div className="bg-white p-2 shadow-md rounded-md">
                        <p className="font-semibold">{label}</p>
                        <p>{`${payload[0].name}: ${payload[0].value}`}</p>
                      </div>
                    ) : null
                  }
                />
                <Pie
                  data={isEmpty ? emptyData : chartData}
                  dataKey="employees"
                  nameKey="work_mode"
                  innerRadius={60}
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
                            className="fill-foreground text-3xl font-bold"
                          >
                            {totalEmployees.toLocaleString()}
                          </tspan>
                          <tspan
                            x={viewBox.cx}
                            y={(viewBox.cy ?? 0) + 24}
                            className="fill-muted-foreground"
                          >
                            Employees
                          </tspan>
                        </text>
                      ) : null
                    }
                  />
                </Pie>
              </PieChart>
            </ChartContainer>
          )}
          <div
            className={`
              xl:py-8
              w-[65px] md:w-full xl:w-[65px]
              flex justify-center
              ${flow === "row" ? "flex-col" : "flex-row"}
              md:gap-2 xl:gap-7
            `}
          >
            {chartData.map((work) => (
              <div key={work.work_mode} className="flex items-center gap-2">
                <div
                  className={`
                    rounded-full
                    w-[10px] h-[10px]
                    md:w-[20px] md:h-[20px]
                    xl:w-[20px] xl:h-[20px]
                    flex-shrink-0
                  `}
                  style={{
                    backgroundColor:
                      work.employees <= 0 ? "#929292" : work.fill,
                  }}
                />
                <div className="flex flex-col">
                  <span className="text-[#131313] text-base">
                    {totalEmployees === 0
                      ? 0
                      : ((work.employees / totalEmployees) * 100).toFixed(0)}
                    %
                  </span>
                  <span className="text-[#929292] text-[13px] whitespace-nowrap">
                    {work.work_mode}
                  </span>
                </div>
              </div>
             ))}
          </div>

        </CardContent>
      </div>

      {/* Overlay “No data available” so it stays sharp */}
      {isEmpty && flow !== "row" && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <span className="text-gray-400 text-lg font-medium">
            No data available
          </span>
        </div>
      )}
    </Card>
  );
}