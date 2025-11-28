"use client";
import InfoAlert from "@/components/_atoms/InfoAlert";
import { WorkingFormatChart } from "@/components/charts/WorkingFormatChart";
import DashBoardCardSection from "@/components/pageSection/DashBoardCardSection";
import { DepartmentMetrics } from "@/components/pageSection/DepartmentMetrics";
import ScheduleSection from "@/components/pageSection/ScheduleSection";
import { employeeColumns } from "@/components/table/columns/employeeColumns";
import { DataTable } from "@/components/table/data-table";
import { useDepartmentWithEmployees } from "@/services/queries";
import { useGlobalStore } from "@/stores/global-store";
import { AppRoutes } from "@/utils/enums/routes-enums";
import { format } from "date-fns";
import { ROUTES_MANIFEST } from "next/dist/shared/lib/constants";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { RiErrorWarningLine } from "react-icons/ri";

const Dashboard = () => {
  const userSession = useGlobalStore((state) => state.userSessionState);
  const [daysLeft, setDaysLeft] = useState<number>(0);
  const [paginate, setPaginate] = useState({
    pageIndex: 0,
    pageSize: 10,
  });

  const {
    department,
    employees: employ,
    isDepartmentSuccess,
    isEmployeesSuccess,
    isEmployeesFetching,
  } = useDepartmentWithEmployees({
    page: paginate.pageIndex + 1,
    limit: paginate.pageSize,
  });
  const router = useRouter();

  const endDate = userSession.data.user?.company?.subscriptions[0]?.end_date;
  const plan = userSession.data.user?.company?.subscriptions[0]?.status;
  const employees = employ?.data.results || [];
  const dept = department?.data.results || [];
  const isDepartmentsEmpty =
    !department || department?.data?.results.length === 0;
  const isEmployeesEmpty = employees.length === 0;

  const noDepartments =
    isDepartmentSuccess && isDepartmentsEmpty && isEmployeesEmpty;
  const noEmployees =
    isEmployeesSuccess && !isDepartmentsEmpty && isEmployeesEmpty;

  const calculateDaysLeft = (endDate: string | undefined): number => {
    if (!endDate) return 0;
    const parsedEndDate = new Date(endDate);
    if (isNaN(parsedEndDate.getTime())) return 0;
    const now = new Date();
    const diffInMilliseconds = parsedEndDate.getTime() - now.getTime();

    return diffInMilliseconds < 0
      ? 0
      : Math.ceil(diffInMilliseconds / (1000 * 60 * 60 * 24));
  };

  useEffect(() => {
    if (!endDate) return;
    const updateDaysLeft = () => setDaysLeft(calculateDaysLeft(endDate));
    updateDaysLeft();
    const interval = setInterval(updateDaysLeft, 1000 * 60 * 60 * 24); // Update daily
    return () => clearInterval(interval);
  }, [endDate]);

  return (
    <>
      <div className="pt-[30px] pb-16 overflow-auto no-scrollbar grid gap-[24px]">
        {noDepartments && (
          <InfoAlert
            route={AppRoutes.DEPARTMENT}
            text={"No employees? create a department to"}
            triggerText={"get started!"}
          />
        )}

        {noEmployees && (
          <InfoAlert
            route={AppRoutes.ADD_EMPLOYEE}
            text={"No employees?"}
            triggerText={"add employee!"}
          />
        )}

        {daysLeft > 7 ? null : daysLeft > 0 ? (
          <InfoAlert
            route={""}
            text={`Enjoy ${daysLeft} days of FREE premium features, subscribe for a better experience`}
            // ${format(new Date(endDate!), "dd/MMM/yy")} 
            triggerText={""}
          />
        ) : plan === "EXPIRED" ? (
          <InfoAlert
            route={""}
            text={`Your plan has expired! Choose a new plan to continue using Hex`}
            triggerText={""}
          />
        ) : null}

        <div className="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-3">
          <DashBoardCardSection
            departments={dept}
            isFetching={isEmployeesFetching}
            employees={employees}
          />
          <ScheduleSection />
        </div>

        <div className="w-full grid gap-[24px] grid-cols-1 md:grid-cols-3 overflow-hidden">
          <WorkingFormatChart
            employees={employees}
            isFetching={isEmployeesFetching}
            flow={"row"}
          />
          <DepartmentMetrics data={department} />
        </div>

        <div className="flex w-full h-full flex-col">
          <h3 className="text-[22px] font-semibold mb-[8px] text-black">
            Employees List
          </h3>
          <DataTable
            pagination={paginate}
            setPagination={(updater: any) =>
              setPaginate((prev: any) =>
                typeof updater === "function" ? updater(prev) : updater
              )
            }
            columns={employeeColumns}
            data={employees}
            count={employ?.data.totalResults}
            isPending={isEmployeesFetching}
            emptyState={{
              message: "You have not added any employee yet!",
              actionLabel: "Add Employee",
              onAction: () => {
                router.push(AppRoutes.EMPLOYEES);
              },
            }}
          />
        </div>
      </div>
    </>
  );
};

export default Dashboard;
