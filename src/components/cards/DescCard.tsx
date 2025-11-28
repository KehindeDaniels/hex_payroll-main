import { AreaChart, CartesianGrid, Area } from "recharts";
import { Card, CardContent } from "../ui/card";
import { ChartContainer } from "../ui/chart";
import { FC } from "react";
import Heading from "../_atoms/Heading";
import { ArrowDown, ArrowUp } from "lucide-react";
import { formatAmount } from "@/utils/helpers";

interface DynamicCardProps {
  title: string;
  value: string;
  data: Record<string, any>[];
  icon: JSX.Element;
  chartConfig?: any;
  isFetching: boolean;
}

const DynamicCard: FC<DynamicCardProps> = ({
  title,
  value,
  data,
  icon,
  chartConfig,
  isFetching,
}) => {
  // sum up the values
  const total = data.reduce(
    (acc, cur) => acc + Number(cur[value] || 0),
    0
  );

  // detect empty
  const isEmpty = !isFetching && total === 0;

  // calculate % change only if we have at least 2 points
  let percentage: number | undefined;
  let stat: "increase" | "decrease" | "neutral" = "neutral";
  if (data.length >= 2 && !isEmpty) {
    const last = Number(data[data.length - 1][value]);
    const prev = Number(data[data.length - 2][value]);
    if (prev === 0) {
      stat = last > 0 ? "increase" : "neutral";
      percentage = last > 0 ? 100 : 0;
    } else {
      const change = ((last - prev) / prev) * 100;
      stat = change > 0 ? "increase" : change < 0 ? "decrease" : "neutral";
      percentage = Math.abs(Number(change.toFixed(0)));
    }
  }

  // format display
  const displayValue =
    value === "amount"
      ? `₦${formatAmount(total)}`
      : total.toString();

  if (isEmpty) {
    return (
      <Card className="w-full sm:h-[149px] rounded-[10px] border overflow-hidden">
        <CardContent className="flex flex-col justify-start p-[14px] h-full">
          {/* icon + title */}
          <div className="flex items-center gap-[7px] mb-6">
            <div className="size-[41px] rounded-full bg-[#1B1C1E] text-white flex justify-center items-center">
              {icon}
            </div>
            <Heading
              size="sm"
              as="h4"
              alignment="left"
              className="text-sm font-semibold tracking-[0.1px] text-[#131313] font-nunito"
            >
              {title}
            </Heading>
          </div>

          {/* big “0” or “N0.00” */}
          <div className="flex items-center h-full">
            <span className="text-[#131313] font-bold text-[22px] font-nunito">
              {value === "amount" && title.includes("Total Bonuses Paid Out") ? `0` : `N00.00`}
            </span>
          </div>
        </CardContent>
      </Card>
    );
  }

  // populated card
  return (
    <Card className="w-full sm:h-[149px] rounded-[10px] border overflow-hidden">
      <CardContent className="flex p-[14px]">
        <div className="flex w-full flex-col justify-between gap-2">
          {/* header */}
          <div className="flex items-center gap-[7px]">
            <div className="size-[41px] rounded-full bg-[#1B1C1E] text-white flex justify-center items-center">
              {icon}
            </div>
            <Heading
              size="sm"
              as="h4"
              alignment="left"
              className="text-sm font-semibold tracking-[0.1px] text-[#131313] font-nunito"
            >
              {title}
            </Heading>
          </div>

          {/* value + percentage + chart */}
          <div className="flex justify-between items-center w-full">
            <div>
              <div className="flex items-center gap-3">
                <span className="text-[#131313] font-bold text-[22px] font-nunito">
                  {displayValue}
                </span>
                {percentage !== undefined && (
                  <span
                    className={`flex justify-center items-center size-[22px] rounded-full ${
                      stat === "increase" ? "bg-[#ADFFAD]" : "bg-[#FFD9B6]"
                    }`}
                  >
                    {stat === "increase" ? (
                      <ArrowUp className="size-[14px] text-[#008000]" />
                    ) : (
                      <ArrowDown className="size-[14px] text-[#FF881B]" />
                    )}
                  </span>
                )}
              </div>
              {percentage !== undefined && (
                <span className="text-xs">
                  {percentage}% from last month
                </span>
              )}
            </div>

            <ChartContainer
              className="min-h-[100px] w-[110px]"
              config={chartConfig}
            >
              <AreaChart accessibilityLayer data={data}>
                <CartesianGrid vertical={false} horizontal={false} />
                <Area
                  dataKey={value}
                  type="natural"
                  fill={stat === "increase" ? "#EEF2FF" : "#FFD9B6"}
                  fillOpacity={0.4}
                  stroke={stat === "increase" ? "#4F46E5" : "#FF881B"}
                />
              </AreaChart>
            </ChartContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DynamicCard;
