"use client";

import {
  GradientButton,
  NormalButton,
} from "@/components/_atoms/GradientButton";
import Heading from "@/components/_atoms/Heading";
import Loader from "@/components/_atoms/Loader";
import DynamicCard from "@/components/cards/DescCard";
import { PaymentsChart } from "@/components/charts/PaymentsChart";
import { WorkingFormatChart } from "@/components/charts/WorkingFormatChart";
import EmployeeMetrics from "@/components/pageSection/EmployeeMetrics";
import LastPayrollSection from "@/components/pageSection/LastPayrollSection";
import PaymentMetrics from "@/components/pageSection/PaymentMetrics";
import { Button } from "@/components/ui/button";
import { ChartConfig } from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/hooks/use-toast";
import { useMutationRequest } from "@/hooks/useMutateData";
import {
  useGetLastMonthPayroll,
  useGetPaymentPageInformationQuery,
} from "@/services/queries";
import { ApiEndpoints } from "@/utils/enums/endpoints-enums";
import { QueryKeys } from "@/utils/enums/query-keys-enums";
import { AppRoutes } from "@/utils/enums/routes-enums";
import { formatCurrency } from "@/utils/helpers";
import { useQueryClient } from "@tanstack/react-query";
import { MdKeyboardArrowRight } from "react-icons/md";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BsPeople } from "react-icons/bs";
import { CiMoneyBill } from "react-icons/ci";
import { RiErrorWarningLine } from "react-icons/ri";
import {  BadgeDollarSignIcon } from "lucide-react";

const chartData = [
  { month: "January", employees: 0 },
  { month: "February", employees: 0 },
];

const chartConfig = {
  employees: {
    label: "Employees",
    color: "hsla(243, 75%, 59%, 1)",
  },
} satisfies ChartConfig;
const Payment = () => {
  const [paginate, setPaginate] = useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: res } = useGetPaymentPageInformationQuery();
  const data = res?.data;
  const { data: payroll, isFetching } = useGetLastMonthPayroll({
    page: paginate.pageIndex + 1,
    limit: paginate.pageSize,
  });
const [selectedCurrency, setSelectedCurrency] = useState("Naira Account");
  //const employees = data?.results?.employee_count || [];



  const chartConfig = {
    employees: {
      label: "Employees",
      color: "hsla(243, 75%, 59%, 1)",
    },
  } satisfies ChartConfig;

  const noPayrolls = payroll?.data?.results?.length === 0;
console.log(data?.totalEmployees, "noPayrolls");
  const createPayrollMutation = useMutationRequest({
    endpoint: ApiEndpoints.PAYROLLS,
    onSuccess: async (res) => {
      console.log(res);
      toast({
        variant: "success",
        title: "Payroll created successfully",
        description: "Redirecting to payroll page...",
      });
      await queryClient.invalidateQueries({
        queryKey: [QueryKeys.PAYROLLS],
        refetchType: "all",
      });
      router.push(`${AppRoutes.SCHEDULE_PAYROLL}/${res.data.id}`);
    },
  });

  const onSubmit = () => {
    const draft = data?.draft_payroll.length === 0;
    if (draft) {
      createPayrollMutation.mutate({
        title: "New Payroll",
      });
      return;
    }
    const existing_draft = data?.draft_payroll[0];
    toast({
      variant: "success",
      title: "You have an existing payroll draft",
      description: "Redirecting to payroll page...",
    });
    router.push(`${AppRoutes.SCHEDULE_PAYROLL}/${existing_draft.id}`);
  };
  console.log(data?.total_salary_payout, "data?.total_salary_payout");
  const totalPayout = formatCurrency(data?.total_salary_payout || 0, "NGN");
  console.log(data?.chartData, "data?.chartData");
  return (
    <div className="flex flex-col w-full justify-center items-center gap-6 pb-12">
      <div className="w-full grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-1 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-1 gap-2">
          {/* available balance start here */}
           
                 <div className="flex w-full justify-between items-center py-[24px]">
                   <Heading
                     size="md"
                     alignment="left"
                     as="h3"
                     className="font-medium text-[24px] "
                   >
                     Payroll
                   </Heading>
                 </div>
           
          <div
            className="
              sm:min-w-[200px]
              gap-2
              h-full
              flex
              p-6
              rounded-[10px]
              flex-row
              justify-between
              items-center
              bg-[#040507]
              bg-[url('/newavailableBgImage.png')]
              bg-center
              border
              font-supreme
            "
          >
            <div className="flex gap-4 justify-between items-end ">
              <div className="flex flex-col justify-center text-white gap-2 w-[220px]">
                <p className="text-[14px] w-[142px]">Available Balance</p>
                <div className="text-[32px] leading-[40px] font-semibold">
                  {data ? formatCurrency(data?.available_balance, "NGN") : "-.-"}
                </div>
              </div>

              <div className="flex justify-between items-center w-full">
                <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
                  <SelectTrigger
                    className="bg-[#E9EAEB] py-[15px] px-5 max-w-[14rem] focus:border-purple-600 w-full lg:w-[198px] h-[43px]"
                  >
                    <SelectValue
                      className="bg-[#E9EAEB] p-2 text-sm rounded-md font-supreme"
                      placeholder="Select Currency"
                    />
                  </SelectTrigger>
                  <SelectContent className="p-2 text-sm rounded-md w-[198px]">
                    {[
                      {
                        value: "Naira Account",
                        flag: "https://flagcdn.com/ng.svg",
                      },
                    ].map(({ flag, value }, i) => (
                      <SelectItem key={i} value={value}>
                        <div className="flex justify-start items-center gap-2">
                          <span className="w-6 h-6">
                            <Image
                              src={flag}
                              alt={""}
                              className="w-full h-full object-contain"
                              width={100}
                              height={100}
                            />
                          </span>
                          <span className="text-sm">{value}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex flex-row justify-between w-[494px] items-start gap-2 font-supreme">
              <div>
                <Button
                  onClick={() => router.push(AppRoutes.FUND_ACCOUNT)}
                  className="text-[#FFFFFF] bg-[#1F2937] hover:text-[#1F2937] px-8 w-[148.67px] text-[14px] leading-[100%] font-supreme font-[500]"
                >
                  Fund
                </Button>
              </div>
              <div>
                <Button
                  onClick={() => onSubmit()}
                  className="bg-[#E9EAEB] text-[#1F2937] px-8 w-[148.67px] text-[14px] leading-[100%] font-supreme font-[500]"
                >
                  Schedule payment
                </Button>
              </div>
              <div>
                <Button
                  onClick={() => router.push(AppRoutes.TRANSACTIONS)}
                  className="bg-[#E9EAEB] text-[#1F2937] px-8 w-[148.67px] text-[14px] leading-[100%] font-supreme font-[500]"
                >
                  Transaction history
                </Button>
              </div>
            </div>
          </div>
          {/* available balance end here */}


          {/* schedule payroll start here */}
          <div className="bg-[#E9EAEB] text-sm gap-4 font-supreme rounded-lg p-4 flex flex-row justify-between items-center  h-[32px]">
            <div className="flex flex-row justify-start items-center gap-2">
              <RiErrorWarningLine className="text-[#1F2937]" fontSize={20} />
              <p className="text-[#1F2937] text-center">
                {noPayrolls
                  ? "Schedule your first payroll"
                  : "Schedule your next payroll"}
              </p>
            </div>
            <Link
              type="button"
              href={AppRoutes.SCHEDULE_PAYROLL}
              className="px-3 text-[#1F2937] rounded-[5px] text-[14px] relative hover:underline overflow-hidden w-
              [181px] h-[26px] flex justify-center items-center"
            >
              <div className="flex justify-center font-medium items-center gap-1 cursor-pointer">
                {createPayrollMutation.isPending ? <Loader /> : "Schedule"}
                <MdKeyboardArrowRight size={16} />
              </div>
            </Link>
          </div>
          {/* schedule payroll end here */}
        </div>

        {data ? (
          <div className="w-full grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-4">
            <DynamicCard
              title={"Total Employee"}
              value={"employees"}
              data={data?.employees_by_month}
              icon={<BsPeople />}
              chartConfig={chartConfig}
              isFetching={isFetching}
            />
            <DynamicCard
              title={"Total Amount Paid Out"}
              value={"amount"}
              data={data?.total_payout}
              icon={<CiMoneyBill />}
              chartConfig={chartConfig}
              isFetching={isFetching}
            />
            <DynamicCard
              title={"Total Salary Paid Out"}
              value={"amount"}
              data={data?.total_salary_payout}
              icon={<CiMoneyBill />}
              chartConfig={chartConfig}
              isFetching={isFetching}
            />
            <DynamicCard
              value="employees"
              title={"Total Bonuses Paid Out"}
              data={chartData}
              icon={<CiMoneyBill />}
              chartConfig={chartConfig}
              isFetching={isFetching}
            />
          </div>
        ) : (
          <div className="w-full grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-2">
            {Array.from({ length: 4 }, (_, i) => (
              <Skeleton
                key={i}
                className="w-full sm:h-[149px] rounded-[10px] border overflow-hidden bg-gray-50"
              />
            ))}
          </div>
        )}
      </div>

      <div className="w-full grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-3 overflow-hidden">
        <PaymentsChart
          payment={data?.payment_type}
          isFetching={isFetching}
          totalAmount={data?.totalAmountPaid}
        />
        <PaymentMetrics data={data?.department_payments} />
      </div>

      <div className="w-full grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-3 overflow-hidden">
        <EmployeeMetrics data={data?.total_salary_payout} />
        <WorkingFormatChart
          data={data?.work_type_percentages}
          isFetching={isFetching}
          flow={"column"}
        />
      </div>
      
      <div className="w-full">
      <LastPayrollSection
        data={payroll}
        isFetching={isFetching}
        pagination={paginate}
        setPagination={(updater: any) =>
          setPaginate((prev: any) =>
            typeof updater === "function" ? updater(prev) : updater
          )
        }
      />
      </div>
    </div>
  );
};

export default Payment;
