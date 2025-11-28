import { formatCurrency } from "@/utils/helpers";
import { BriefcaseBusiness, TrendingUp, UsersRound } from "lucide-react";
import { FaNairaSign } from "react-icons/fa6";
import DashBoardCard from "../cards/DashBoardCard";
import { Skeleton } from "../ui/skeleton";

const DashBoardCardSection = ({
  employees,
  departments,
  isFetching,
}: {
  employees: any;
  departments: any;
  isFetching: boolean;
}) => {
  const totalSalary = employees.reduce(
    (acc: any, curr: any) => acc + curr?.paymentInfo?.salary_amount,
    0
  );

  const cardData = [
    {
      title: "Employees",
      description: "Total number of employees",
      count: employees?.length,
      icon: <UsersRound width={24} height={24} className="text-black" />,
    },
    {
      title: "Payments",
      description: "Total monthly payments",
      count: formatCurrency(totalSalary ?? 0, "NGN"),
      icon: <FaNairaSign width={24} height={24} className="text-black" />,
    },
    {
      title: "Departments",
      description: "Toatal number of departments",
      count: departments?.length,
      icon: <BriefcaseBusiness width={24} height={24} className="text-black" />,
    },
    {
      title: "Trending Talents",
      description: "New employees to the team",
      count: employees?.length,
      icon: <TrendingUp width={24} height={24} className="text-black" />,
    },
  ];

  return !isFetching ? (
    <div className="grid col-span-2 grid-cols-1 md:grid-cols-2 gap-[24px]">
      {cardData.map((card, index) => (
        <DashBoardCard
          key={index}
          title={card.title}
          description={card.description}
          count={card.count}
          icon={card.icon}
        />
      ))}
    </div>
  ) : (
    <div className="grid col-span-2 grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
      {Array.from({ length: 4 }, (_, i) => (
        // <Skeleton
        //   key={i}
        //   className="relative rounded-[8px] p-6 flex w-full h-[196px] overflow-hidden bg-gray-200"
        // />
        <div key={i} className="relative rounded-[8px] p-6 flex w-full h-[196px] overflow-hidden sk_bg"></div>
      ))}
    </div>
  );
};

export default DashBoardCardSection;
