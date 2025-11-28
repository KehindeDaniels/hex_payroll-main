import { ArrowUp, Users } from "lucide-react";
import { Card, CardContent, CardTitle } from "../ui/card";
import Heading from "../_atoms/Heading";
import { ChartContainer } from "../ui/chart";
import { Area, AreaChart, CartesianGrid } from "recharts";

const StatCardWithChart = ({
  title,
  value,
  chartData,
  percentageChange,
  chartConfig,
}: {
  title: string;
  value: number;
  chartData: any;
  percentageChange: any;
  chartConfig: any;
}) => {
  return (
    <Card className="flex flex-col justify-between p-[18px] w-full h-[149px] rounded-[10px] border border-[#B5B5B5] shadow-none">
      <CardTitle className="flex justify-start ">
        <div className="flex justify-center items-center gap-[7px]">
          <div className="size-[41px] rounded-full bg-[#1B1C1E] flex justify-center items-center">
            <Users className="size-[18px] text-white" />
          </div>
          <Heading
            size="sm"
            alignment="left"
            as="h4"
            className="text-sm font-semibold tracking-[0.1px] text-[#131313]"
          >
            {title}
          </Heading>
        </div>
      </CardTitle>

      <CardContent className="flex justify-between p-0">
        <div className="flex flex-col gap-[4]">
          <div className="flex gap-[8px]">
            <span className="text-[#131313] font-semibold text-[22px]">
              {value || 0}
            </span>
            <div className="flex justify-center items-center">
              <span className="flex justify-center items-center size-[22px] rounded-full bg-[#ADFFAD] mr-[4px]">
                <ArrowUp className="size-[14px] text-[#008000]" />
              </span>
              <span className="text-[#008000] text-[14px] font-medium tracking-[0.4px]">
                {Number(percentageChange) > 0 ? "+" : ""}
                {percentageChange}%
              </span>
            </div>
          </div>
          <p className="font-[400] font-supreme text-[14px] text-grey-300 ">
            from last quater
          </p>
        </div>

        {chartData && (
          <ChartContainer
            className="min-h-[50px] min-w-[100px]"
            config={chartConfig}
          >
            <AreaChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} horizontal={false} />
              <Area
                dataKey="count"
                type="natural"
                fill="hsla(270, 100%, 95%, 1)"
                fillOpacity={0.4}
                stroke="hsla(243, 75%, 59%, 1)"
              />
            </AreaChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
};

export default StatCardWithChart;
