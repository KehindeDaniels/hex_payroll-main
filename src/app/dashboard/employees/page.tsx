"use client";
import { EmployeeResponse, TTableFilter } from "@/app/types";
import Heading from "@/components/_atoms/Heading";
import Loader from "@/components/_atoms/Loader";
import SwitchButton from "@/components/_atoms/SwitchButton";
import StatCardWithChart from "@/components/cards/StatCardWithChart";
import TableFilter from "@/components/filter/Filter";
import AddEmployeeModal from "@/components/modals/AddEmployeeModal";
import EmployeeGridSection from "@/components/pageSection/EmployeeGridSection";
import { employeeColumns } from "@/components/table/columns/employeeColumns";
import { DataTable } from "@/components/table/data-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer } from "@/components/ui/chart";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Popover, PopoverTrigger } from "@/components/ui/popover";
import { useEmployeeCsv, useEmployeeTable } from "@/services/queries";
import { AppRoutes } from "@/utils/enums/routes-enums";
import { getLatestPercentageChange, groupByMonth } from "@/utils/helpers";
import {
  ArrowUp,
  BadgeDollarSignIcon,
  CalendarDays,
  ChevronRight,
  Download,
  Filter,
  LayoutGrid,
  List,
  LucideLink,
  Plus,
  Search,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Area, AreaChart, CartesianGrid } from "recharts";
import { toast } from "sonner";

const EmployeePage = () => {
  const [isListSelected, setIsListSelected] = useState(false);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  const [paginate, setPaginate] = useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const [filters, setFilters] = useState<TTableFilter>({
    first_name: "",
    designation: "",
    status: "",
    department_id: "",
  });
  const [appliedFilters, setAppliedFilters] = useState(filters);
  const [isFiltersActive, setIsFilterActive] = useState(false);
  const router = useRouter();

  const handleToggle = () => {
    setIsListSelected((prev) => !prev);
  };

  ////////////TABLE QUERY////////
  const { data, isFetching } = useEmployeeTable({
    page: paginate.pageIndex + 1,
    limit: paginate.pageSize,
    filters: { ...appliedFilters, first_name: debouncedSearch },
  });

  const employees: EmployeeResponse[] | [] = data?.data.results || [];
  const count = data?.data.totalResults || 0;
  const departmentCount = data?.data.departmentCount || 0;
  const incomplete = data?.data.totalIncompleteProfiles

  const handleNavigation = (e: React.MouseEvent) => {
    if (departmentCount === 0) {
      e.preventDefault();
      toast.info("Create a department", {
        description:
          "A department must be created first before adding employees",
      });
      router.push(AppRoutes.DEPARTMENT);
    }
  };

  const chartData = data?.data.chartData;

  const chartConfig = {
    employees: {
      label: "Count",
      color: "hsla(243, 75%, 59%, 1)",
    },
  } satisfies ChartConfig;

  const applyFilters = () => {
    setAppliedFilters(filters);
  };

  const clearFilters = () => {
    setFilters({
      first_name: "",
      designation: "",
      status: "",
      department_id: "",
    });
    setAppliedFilters({
      first_name: "",
      designation: "",
      status: "",
      department_id: "",
    });
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  const handleSearchInputChange = (value: string) => {
    setSearch(value);
  };

  const { fetchCsv } = useEmployeeCsv();

  /////////////DOWNLOAD CSV////////////////
  const downloadCsv = async () => {
    try {
      setLoading(true);
      const csvData = await fetchCsv();
      const blob = new Blob([csvData], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Employees.csv";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      toast.error("Error downloading CSV", {
        description:
          "Failed to download CSV. Please try again.A department must be created first before adding employees",
      });
      console.error("Error downloading CSV:", error);
    }
  };

  /////////////////PERCNTAGE INCREASE/DECREASE IN EMPLOYEES PER MONTH////////////////
  const groupedData = groupByMonth(employees);
  const latestChange = getLatestPercentageChange(groupedData);

  useEffect(() => {
    const checkIfFilterIsActive = () => {
      const isActive = (
        Object.keys(appliedFilters) as Array<keyof TTableFilter>
      ).some((key) => !!appliedFilters[key]);
      setIsFilterActive(isActive);
    };

    checkIfFilterIsActive();
  }, [appliedFilters]);

  return (
    <div className="grid py-[24px]">
      <div className="flex w-full justify-between items-center">
        <Heading
          size="md"
          alignment="left"
          as="h3"
          className="font-medium text-[24px] "
        >
          Employees
        </Heading>
      </div>

      {/* INFO CARDS */}

      <section className="mt-[32px] gap-[20px] grid grid-cols-4">
        <StatCardWithChart
          chartConfig={chartConfig}
          chartData={chartData}
          percentageChange={latestChange?.percentageChange}
          title="Total Employee"
          value={data?.data.totalEmployees}
        />

        <Card className="flex flex-col justify-between shadow-none p-[18px] w-full h-[149px] rounded-[10px] border border-[#B5B5B5]">
          <CardTitle>
            <div className="flex items-center gap-[7px]">
              <div className="size-[41px] bg-[#FFD4AD] flex justify-center items-center rounded-full">
                <BadgeDollarSignIcon className="text-[#FF881B] size-[18px] " />
              </div>
              <Heading
                size="sm"
                alignment="left"
                as="h4"
                className="text-sm font-semibold tracking-[0.1px] text-[#131313]"
              >
                Incomplete Profile
              </Heading>
            </div>
          </CardTitle>

          <CardContent className="h-fit p-0">
            <div className="flex mt-6 ">
              <span className="text-[#131313] font-semibold text-[22px] mr-[13px]">
                {incomplete}
              </span>
              {incomplete > 0 && (
                <Link
                  href={AppRoutes.INCOMPLETE_PROFILES}
                  className="hover:cursor-pointer flex justify-center items-center group/seeall"
                >
                  <div className="text-[14px] font-supreme font-semibold tracking-[0.15px] text-[#FF881B] mr-[5px] transition-all group-hover/seeall:mr-[8px] ">
                    See All
                  </div>
                  <ChevronRight className="text-[#FF881B] size-4" />
                </Link>
              )}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* --------------TABLE SECTION-------------- */}
      <div className="grid mt-8">
        <div className="flex flex-wrap gap-8 gap-y-2 w-full justify-between items-center">
          {/* //search button */}
          <div className="flex items-center gap-[8px] border-[1px] border-grey-200 rounded-[8px] h-[36px] w-full lg:w-[366px] py-[10px] px-[12px]">
            <Search className="text-grey-200 size-[16px] " />
            <input
              placeholder="Search Employee..."
              value={search}
              onChange={(e) => handleSearchInputChange(e.target.value)}
              className="text-grey-200 h-full flex-1 leading-[20px] font-supreme font-[300] text-[14px] !border-none shadow-none focus:border-none focus:outline-none "
            />
          </div>

          {/* //other buttons */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2 md:gap-4">
            <Button className="border border-grey-200 !m-0 px-[12px] py-[10px] h-[36px] min-w-[106px] rounded-[8px] flex justify-start items-center gap-[8px] text-grey-500 font-supreme font-[300] !shadow-none hover:!shadow-sm">
              <CalendarDays className="size-[16px]" />
              Today
            </Button>
            <Button
              disabled={loading}
              onClick={downloadCsv}
              className="border border-grey-200 !m-0 px-[12px] py-[10px] h-[36px] min-w-[106px] rounded-[8px] flex justify-start items-center gap-[8px] text-grey-500 font-supreme font-[300] !shadow-none hover:!shadow-sm"
            >
              {loading ? (
                <Loader />
              ) : (
                <div className="flex justify-center text-grey-500 gap-2">
                  Download Report
                  <Download className="size-[16px] " strokeWidth={2} />
                </div>
              )}
            </Button>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  className={` transition-all border border-grey-200 !m-0 px-[12px] py-[10px] h-[36px] rounded-[8px] flex justify-start items-center gap-[8px] text-grey-500 font-supreme font-[300] !shadow-none hover:!shadow-sm  ${
                    isFiltersActive &&
                    "bg-primary-600 hover:!bg-primary-600 border-primary-600 text-white"
                  }`}
                >
                  Filter <Filter className="size-[16px] " strokeWidth={2} />
                </Button>
              </PopoverTrigger>
              <TableFilter
                filters={filters}
                setFilters={setFilters}
                clearFilters={clearFilters}
                onApplyFilters={applyFilters}
              />
            </Popover>

            <SwitchButton
              isListSelected={isListSelected}
              handleToggle={handleToggle}
            />
          </div>

          {/* ADD EMPLOYEE BUTTON */}

          <DropdownMenu>
            <DropdownMenuTrigger className="font-supreme font-[300] bg-primary-600 active:scale-[0.9] transition-all scale-100 gap-[10px] px-[24px] py-[16px] text-white rounded-[8px] text-[16px] relative overflow-hidden w-fit h-[48px] flex justify-center items-center focus:outline-none">
              <Plus className="size-[14px] " /> Add Employee
            </DropdownMenuTrigger>

            <DropdownMenuContent className="p-2 bg-white w-[181px] font-supreme text-base tracking-[0.5px] flex flex-col gap-2">
              <DropdownMenuItem className="flex items-center gap-[3px] font-normal ">
                <Link
                  href={AppRoutes.ADD_EMPLOYEE}
                  onClick={handleNavigation}
                  className="flex w-full items-center gap-1"
                >
                  <span className="w-[30px] h-[30px] bg-[#E7E7E7] justify-center items-center flex rounded-full">
                    <LucideLink className="size-[18px]" />
                  </span>
                  <span>Manually</span>
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem
                asChild
                className="flex items-center gap-[3px] font-normal p-2"
              >
                <AddEmployeeModal />
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* TABLE  */}

        <div className="w-full overflow-auto">
          <div className="mt-4">
            {isListSelected ? (
              <EmployeeGridSection
                count={count}
                employees={employees}
                isPending={isFetching}
              />
            ) : (
              <DataTable
                pagination={paginate}
                setPagination={(updater: any) =>
                  setPaginate((prev: any) =>
                    typeof updater === "function" ? updater(prev) : updater
                  )
                }
                columns={employeeColumns}
                data={employees}
                count={data?.data.totalResults}
                isPending={isFetching}
                emptyState={{
                  message: "You have not created any payroll yet!",
                  actionLabel: "Schedule",
                  onAction: () => router.push("/dashboard/newpayment"),
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeePage;
