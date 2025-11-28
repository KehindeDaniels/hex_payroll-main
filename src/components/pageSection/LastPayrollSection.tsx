// components/dashboard/LastPayrollSection.tsx
"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Heading from "@/components/_atoms/Heading";
import { DataTable } from "@/components/table/data-table";
import { employeePayrollColumn } from "@/components/table/columns/employeePayrollColumns";
import { AppRoutes } from "@/utils/enums/routes-enums";

type ApiPayload = {
  results: any[];
  totalResults: number;
};

type Props = {
  data?: { data?: ApiPayload };
  isFetching: boolean;
  pagination: {
    pageIndex: number;
    pageSize: number;
  };
  setPagination: (updater: any) => void;
};

export default function LastPayrollSection({
  data,
  isFetching,
  pagination,
  setPagination,
}: Props) {
  const router = useRouter();
  // Safely unwrap, with fallbacks
  const payrolls = data?.data?.results ?? [];
  const totalCount = data?.data?.totalResults ?? 0;

  return (
    <div className="grid gap-3 w-full">
      <div className="flex justify-between items-center gap-8">
        <Heading size="sm" as="h3" className="text-xl font-bold font-nunito">
          Last Month’s Payroll
        </Heading>

        <Link
          href={AppRoutes.PAYROLLS}
          className="flex items-center text-sm"
        >
          <div className="flex items-center justify-center text-[#FFFFFF] bg-[#1F2937] rounded-md hover:bg-[#334155] hover:text-white px-8 h-[40px] text-[14px] leading-[100%] font-supreme font-[500]">
            See All Payouts
          {/* <ChevronRight size={18} /> */}
          </div>
        </Link>
      </div>

      <DataTable
        columns={employeePayrollColumn}
        data={payrolls}
        count={totalCount}
        pagination={pagination}
        setPagination={setPagination}
        isPending={isFetching}
        emptyState={{
          message: "You have not created any payroll yet!",
          actionLabel: "Schedule",
          onAction: () => router.push("/dashboard/payroll/schedule"),
        }}
      />
    </div>
  );
}
