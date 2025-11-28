"use client";
import BasicCard from "@/components/cards/BasicCard";
import DynamicCard from "@/components/cards/DescCard";
import PayrollSection from "@/components/pageSection/PayrollSection";
import { ChartConfig } from "@/components/ui/chart";
import { useGetAllPayrolls, useGetPaymentPageInformationQuery } from "@/services/queries";
import { formatAmount, formatCurrency } from "@/utils/helpers";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BsPeople } from "react-icons/bs";
import { CiMoneyBill } from "react-icons/ci";
import { FaArrowLeftLong } from "react-icons/fa6";

type Props = {};

const chartData = [
  { month: "January", employees: 186 },
  { month: "February", employees: 102 },
  { month: "March", employees: 237 },
  { month: "April", employees: 73 },
  // { month: "May", employees: 209 },
  // { month: "June", employees: 214 },
];

const chartConfig = {
  employees: {
    label: "Employees",
    color: "hsla(243, 75%, 59%, 1)",
  },
} satisfies ChartConfig;
const Page = (props: Props) => {
  const router = useRouter();
  const [paginate, setPaginate] = useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const { data, isFetching } = useGetAllPayrolls({
    page: paginate.pageIndex + 1,
    limit: paginate.pageSize,
  });
  const payrolls = data?.data.results || []
  console.log("payroll data", data);


  return (
    <div className="flex flex-col gap-2 justify-center items-center pb-12">
      <div className="w-full flex justify-start items-center gap-8 text-3xl cursor-pointer">
        <FaArrowLeftLong onClick={() => router.back()} />
        <p className="capitalize">Payrolls</p>
      </div>
      <div className="flex flex-col justify-start items-start w-full mt-6">
        <div className="flex gap-4 justify-start items-center w-full max-w-[50rem]">
          <BasicCard
            title={"Total Salary Paid Out"}
            value={formatCurrency(
              formatAmount(data?.data?.totalAmountPaid ?? 0),
              "NGN"
            )}
            icon={<CiMoneyBill />}
          />
          <BasicCard
            title={"Total Payrolls Processed"}
            value={data?.data.totalPayrolls ?? 0}
            icon={<BsPeople />}
          />
        </div>
      </div>
      <div className="mt-4 flex w-full justify-start items-center">
        <PayrollSection
          isFetching={isFetching}
          data={payrolls}
          paginate={paginate}
          setPaginate={setPaginate}
          count={data?.data.totalResults}
        />
      </div>
    </div>
  );
};

export default Page;
