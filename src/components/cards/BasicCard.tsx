import { FC } from "react";
import Heading from "../_atoms/Heading";
import { Card, CardContent } from "../ui/card";

interface DynamicCardProps {
  title: string;
  stat?: "increase" | "decrease";
  value: string;
  percentage?: number;
  chartData?: any[];
  icon: JSX.Element;
  chartConfig?: any;
}

const BasicCard: FC<DynamicCardProps> = ({
  title,
  value,
  stat,
  percentage,
  chartData,
  icon,
  chartConfig,
}) => {
  return (
    <Card className="w-full sm:h-[111px] rounded-[10px] border border-l-[14px] border-[#1F2937] overflow-hidden">
      <CardContent className="flex p-[14px] h-full justify-center items-center">
        <div className="flex w-full justify-between items-center gap-2 flex-col">
          <div className="flex w-full justify-start items-center gap-[7px]">
            <Heading
              size="sm"
              alignment="left"
              as="h4"
              className="text-lg font-semibold tracking-[0.1px] text-[#131313]"
            >
              {title}
            </Heading>
          </div>

          <div className="flex justify-between items-center gap-2 w-full">
            <div className="flex flex-col justify-start items-start">
              <div className="flex gap-3">
                <span className="text-[#131313] font-bold text-[30px]">
                  {value}
                </span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default BasicCard;
