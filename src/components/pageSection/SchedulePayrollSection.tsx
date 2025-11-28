"use client";
import { toast } from "@/hooks/use-toast";
import { useMutationRequest } from "@/hooks/useMutateData";
import { ApiEndpoints } from "@/utils/enums/endpoints-enums";
import { QueryKeys } from "@/utils/enums/query-keys-enums";
import { useQueryClient } from "@tanstack/react-query";
import React, { useEffect, useMemo, useState } from "react";
import { IoCloseCircleOutline } from "react-icons/io5";
import Heading from "../_atoms/Heading";
import { employeePayrollColumn } from "../table/columns/employeePayrollColumns";
import { SchedulePayrollDataTable } from "../table/SchedulePayrollDataTable";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

interface Props {
  data: any[];
  payrollId: string;
  paginate: {
    pageIndex: number;
    pageSize: number;
  };
  setPaginate: React.Dispatch<
    React.SetStateAction<{
      pageIndex: number;
      pageSize: number;
    }>
  >;
}

const SchedulePayrollSection: React.FC<Props> = ({
  data,
  payrollId,
  paginate,
  setPaginate,
}) => {
  const [table, setTable] = useState(0);
  const [tableData, setTableData] = useState<any[]>([]);
  const [activeStatus, setActiveStatus] = useState<string>("");
  const [rowSelection, setRowSelection] = useState({});
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const queryClient = useQueryClient()

  const status: any[] = useMemo(() => {
    const grouped = data.reduce(
      (acc, employee) => {
        if (!acc[employee.status]) {
          acc[employee.status] = { label: employee.status, value: [] };
        }
        acc[employee.status].value.push(employee);
        return acc;
      },
      {} // Initial value (empty object) to avoid the TypeError
    );

    return Object.values(grouped); // Convert object to array
  }, [data]);


  useEffect(() => {
    if (data.length === 0) return;

    // Find the default status ("PENDING" first, then fallback to "PAID")
    const defaultStatus = data.some((employee) => employee.status === "PENDING")
      ? "PENDING"
      : "PAID";

    // Set the table data and active status based on the default status
    const defaultData = data.filter((employee) => employee.status === defaultStatus);
    setTableData(defaultData);
    setActiveStatus(defaultStatus); // <-- Ensure the correct button is active
  }, [data]);

  const sortedStatus = useMemo(() => {
    const priority: any = { PENDING: 1, PAID: 2, EXCLUDED: 3, FAILED: 4 };

    return [...status].sort((a, b) => (priority[a.label] || 5) - (priority[b.label] || 5));
  }, [status]);

  const buttonLabels: Record<string, string> = {
    PENDING: "Included",
    EXCLUDED: "Excluded",
    PAID: "Paid",
    FAILED: "Failed",
  };



  const employeePayrollMutation = useMutationRequest({
    endpoint: `${ApiEndpoints.PAYROLLS}/${payrollId}/employees`,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: [QueryKeys.GET_PAYROLL], refetchType: "all" }),
        queryClient.invalidateQueries({ queryKey: [QueryKeys.GET_PAYROLL_EMPLOYEES], refetchType: "all" })
      ])
      toast({
        variant: "success",
        title: "Payroll updated!",
      })
      setTable(0)
      setSelectedIds([])
    },
  });

  function onSubmit() {
    employeePayrollMutation.mutate({
      action: activeStatus === "EXCLUDED" ? "ADD" : "REMOVE",
      employees: selectedIds,
    });
  }

  return (
    <div className="grid gap-6 w-full">
      <div className="flex w-full justify-between items-center">
        <div className="flex gap-8 gap-y-2 justify-between items-center w-fit">
          <Heading
            size="sm"
            alignment="left"
            as="h3"
            className="text-2xl font-semibold"
          >
            Employee List
          </Heading>
          {selectedIds.length > 0 && (
            <div className="flex gap-8">
              <button
                onClick={onSubmit}
                disabled={employeePayrollMutation.isPending}
                type="button"
                className="flex gap-2 px-4 whitespace-nowrap text-sm items-center justify-center h-8 bg-gradient-to-r bg-[#40346B] border border-[#B5B5B5] text-white rounded-lg shadow-md  transition duration-300"
              >
                <IoCloseCircleOutline fontSize={24} />
                {employeePayrollMutation.isPending
                  ? "Loading"
                  : `${activeStatus === "EXCLUDED" ? "Add" : "Remove"} ${selectedIds.length > 1 ? `${selectedIds.length} employees` : "1 employee"} from this payroll`}
              </button>
            </div>
          )}
        </div>

        <div>
          <Input
            placeholder="Search"
            iconLeft
            className="text-grey-200 w-[18.4rem] h-9 py-2 px-3 rounded-[8px]"
          />
        </div>
      </div>

      {/* 
 */}

      <div className="flex gap-8 gap-y-2 w-full items-center">
        {sortedStatus.map(({ label, value }) =>
          value.length > 0 ? (
            <button
              key={label}
              type="button"
              onClick={() => {
                setTableData(value);
                setActiveStatus(label);
              }}
              className={`px-8 py-2 h-12 rounded-md transition-colors duration-300 
            ${activeStatus === label ? "bg-black text-white" : "bg-transparent text-black border border-black"}`}
            >
              {buttonLabels[label] || label}
            </button>
          ) : null
        )}
      </div>

      <SchedulePayrollDataTable
        // isPending={isFetching}
        pagination={paginate}
        setPagination={(updater: any) =>
          setPaginate((prev: any) =>
            typeof updater === "function" ? updater(prev) : updater
          )
        }
        columns={employeePayrollColumn}
        data={tableData}
        rowSelection={rowSelection}
        setRowSelection={setRowSelection}
        count={paginate.pageSize}
      />
    </div>
  );
};

export default SchedulePayrollSection;
