"use client";
import TableFilter from "@/components/filter/Filter";
import { incompleteEmployeeColumns } from "@/components/table/columns/incompleteEmployeeColumns";
import { DataTable } from "@/components/table/data-table";
import { Button } from "@/components/ui/button";
import { Popover, PopoverTrigger } from "@/components/ui/popover";
import { useIncompleteProfile } from "@/services/queries";
import { ArrowLeftIcon, CalendarDays, Filter, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const IncompleteProfiles = () => {
  const [paginate, setPaginate] = useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const [filters, setFilters] = useState({
    first_name: "",
    designation: "",
    status: "",
    department_id: "",
  });
  const [appliedFilters, setAppliedFilters] = useState(filters);

  const { data: users, isPending } = useIncompleteProfile({
    page: paginate.pageIndex + 1,
    limit: paginate.pageSize,
    filters: { ...appliedFilters },
  });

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

  const employees =
    users?.data?.results?.filter(
      (user: any) => user.profile_complete !== true
    ) || [];

  return (
    <>
      <Link
        href={"/dashboard/employees"}
        className="mb-8 w-fit mt-[25px] flex text-2xl font-semibold gap-1 items-center"
      >
        <ArrowLeftIcon className="size-10" />
        Incomplete Profiles
      </Link>

      {/* --------------TABLE SECTION-------------- */}
      <div className="grid mt-8 overflow-auto">
        <div className="flex w-full justify-between items-center">
          <div className="flex w-full">
            {/* //search button */}
            <div className="flex items-center gap-[8px] border-[1px] border-grey-200 rounded-[8px] h-[36px] w-full lg:w-[366px] py-[10px] px-[12px]">
              <Search className="text-grey-200 size-[16px] " />
              <input
                placeholder="Search Employee..."
                // value={search}
                // onChange={(e) => handleSearchInputChange(e.target.value)}
                className="text-grey-200 h-full flex-1 leading-[20px] font-supreme font-[300] text-[14px] !border-none shadow-none focus:border-none focus:outline-none "
              />
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-2 md:gap-4">
            <Button className="border border-grey-200 !m-0 px-[12px] py-[10px] h-[36px] min-w-[106px] rounded-[8px] flex justify-start items-center gap-[8px] text-grey-500 font-supreme font-[300] !shadow-none hover:!shadow-sm">
              <CalendarDays className="size-[16px]" />
              Today
            </Button>
            <Popover>
              <PopoverTrigger asChild>
                <Button className="border border-grey-200 !m-0 px-[12px] py-[10px] h-[36px] rounded-[8px] flex justify-start items-center gap-[8px] text-grey-500 font-supreme font-[300] !shadow-none hover:!shadow-sm">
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
          </div>
        </div>
        <div className="w-full overflow-auto mb-[52px] mt-6">
          <DataTable
            pagination={paginate}
            setPagination={(updater: any) =>
              setPaginate((prev: any) =>
                typeof updater === "function" ? updater(prev) : updater
              )
            }
            columns={incompleteEmployeeColumns}
            data={employees}
            count={users?.data.totalResults}
            isPending={isPending}
          />
        </div>
      </div>
    </>
  );
};

export default IncompleteProfiles;
