"use client";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
} from "@/components/ui/chart";
import { useMemo } from "react";
import { Label, Pie, PieChart } from "recharts";

const chartData = [
  { work_mode: "Full Time", employees: 275, fill: "hsla(24, 100%, 55%, 1)" },
  { work_mode: "Part Time", employees: 200, fill: "hsla(270, 100%, 95%, 1)" },
  { work_mode: "Internship", employees: 287, fill: "hsla(0, 0%, 0%, 1)" },
];

const chartConfig = {
  employees: {
    label: "Employees",
  },
  Remote: {
    label: "Hybrid",
    color: "hsl(var(--chart-1))",
  },
  Onsite: {
    label: "Onsite",
    color: "hsl(var(--chart-2))",
  },
  Hybrid: {
    label: "Remote",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig;

export function EmployeesCharts() {
  const totalEmployees = useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.employees, 0);
  }, []);

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-start"></CardHeader>
      <CardContent className="flex flex-col justify-between items-center">
        <ChartContainer
          config={chartConfig}
          className="aspect-square min-h-[250px] max-w-[250px]"
        >
          <PieChart>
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
            <Pie
              data={chartData}
              dataKey="employees"
              nameKey="work_mode"
              innerRadius={60}
              strokeWidth={5}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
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
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          Employees
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="flex justify-center items-center gap-4">
          {chartData.map((work) => (
            <div key={work.work_mode} className="flex items-center gap-2">
              <div
                className="size-[10px] md:size-[5px] xl:size-[10px] rounded-full bg-[#F6F6F6]"
                style={{ backgroundColor: work.fill }}
              />
              <div className="flex flex-col">
                <span className="text-[#131313] text-base">
                  {((work.employees / totalEmployees) * 100).toFixed(0)}%
                </span>
                <span className="text-[#929292] text-[12px]">
                  {work.work_mode}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
