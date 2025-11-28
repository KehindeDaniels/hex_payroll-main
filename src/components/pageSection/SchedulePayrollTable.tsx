"use client";
import { formPayrollData } from "@/schema/payroll.schema";
import { CheckCircle2 } from "lucide-react";
import React, { useMemo, useState } from "react";
import { IoCheckmarkCircleOutline, IoCloseCircleOutline } from "react-icons/io5";
import { toast } from "sonner";
import { z } from "zod";
import Heading from "../_atoms/Heading";
import { scheduleEmployeePayroll } from "../table/columns/scheduleEmployeePayroll";
import { SchedulePayrollDataTable } from "../table/SchedulePayrollDataTable";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

interface Props {
    data: any[];
    selectedIds: string[];
    setSelectedIds: React.Dispatch<React.SetStateAction<string[]>>;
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
    onSubmit(values: z.infer<typeof formPayrollData>): void
}

const SchedulePayrollTable: React.FC<Props> = ({
    data,
    paginate,
    setPaginate,
    selectedIds,
    setSelectedIds,
    onSubmit
}) => {
    const [activeStatus, setActiveStatus] = useState<string>("included");
    const [rowSelection, setRowSelection] = useState({});
    const [searchTerm, setSearchTerm] = useState("");

    const excluded = useMemo(
        () => data.filter((employee) => selectedIds.includes(employee.id)),
        [data, selectedIds]
    );

    const included = useMemo(
        () => data.filter((employee) => !selectedIds.includes(employee.id)),
        [data, selectedIds]
    );

    // Get the current view data based on active tab
    const tableData = useMemo(() => {
        const currentData = activeStatus === "excluded" ? excluded : included;

        if (searchTerm) {
            return currentData.filter(employee =>
                employee.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                employee.email?.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        return currentData;
    }, [activeStatus, excluded, included, searchTerm]);

    // Handle excluding employees
    const handleExcludeEmployees = () => {
        if (Object.keys(rowSelection).length === 0) return;
        const employeeIds: string[] = [];
        for (const rowId of Object.keys(rowSelection)) {
            // The row IDs in rowSelection are the indices in the current view
            const employee = tableData[parseInt(rowId)];
            if (employee && employee.id) {
                employeeIds.push(employee.id);
            }
        }

        if (employeeIds.length === 0) return;

        setSelectedIds(prev => {
            const existingIds = new Set(prev);
            const uniqueNewIds = employeeIds.filter(id => !existingIds.has(id));
            return [...prev, ...uniqueNewIds];
        });

        setRowSelection({});

        toast.info("Employees excluded", {
            description: `${employeeIds.length} employee(s) excluded from this payroll`,
        });
    };

    // Handle including employees (moving back from excluded to included)
    const handleIncludeEmployees = () => {
        if (Object.keys(rowSelection).length === 0) return;
        const employeeIds: string[] = [];
        for (const rowId of Object.keys(rowSelection)) {
            const employee = tableData[parseInt(rowId)];
            if (employee && employee.id) {
                employeeIds.push(employee.id);
            }
        }
        if (employeeIds.length === 0) return;
        setSelectedIds(prev => prev.filter(id => !employeeIds.includes(id)));
        setRowSelection({});

        toast("Employees included", {
            description: `${employeeIds.length} employee(s) added back to this payroll`,
        });
    };

    // Clear all exclusions
    const clearAllExclusions = () => {
        setSelectedIds([]);
        setRowSelection({});

        toast("All exclusions cleared", {
            description: "All employees are now included in this payroll",
        });
    };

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

                    {/* Action buttons based on current view and selection */}
                    {Object.keys(rowSelection).length > 0 && (
                        <div className="flex gap-4">
                            {activeStatus === "included" ? (
                                <button
                                    onClick={handleExcludeEmployees}
                                    type="button"
                                    className="flex gap-2 px-4 whitespace-nowrap text-sm items-center justify-center h-8 bg-gradient-to-r bg-[#40346B] border border-[#B5B5B5] text-white rounded-lg shadow-md transition duration-300"
                                >
                                    <IoCloseCircleOutline fontSize={24} />
                                    Exclude {Object.keys(rowSelection).length} Employees
                                </button>
                            ) : (
                                <button
                                    onClick={handleIncludeEmployees}
                                    type="button"
                                    className="flex gap-2 px-4 whitespace-nowrap text-sm items-center justify-center h-8 bg-gradient-to-r from-green-500 to-green-600 border border-[#B5B5B5] text-white rounded-lg shadow-md transition duration-300"
                                >
                                    <IoCheckmarkCircleOutline fontSize={24} />
                                    Include {Object.keys(rowSelection).length} Employees
                                </button>
                            )}
                        </div>
                    )}

                    {/* Show total exclusion count */}
                    {selectedIds.length > 0 && (
                        <div className="text-sm text-gray-500">
                            Total excluded: {selectedIds.length}
                            <button
                                onClick={clearAllExclusions}
                                className="ml-2 text-blue-500 underline"
                            >
                                Clear all
                            </button>
                        </div>
                    )}
                </div>

                <div>
                    <Input
                        placeholder="Search employees"
                        iconLeft
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="text-grey-200 w-[18.4rem] h-9 py-2 px-3 rounded-[8px]"
                    />
                </div>
            </div>

            {/* Toggle Buttons for Included/Excluded */}
            <div className="flex gap-4 mt-4">
                <Button
                    type="button"
                    onClick={() => {
                        setActiveStatus("included");
                        setRowSelection({});
                    }}
                    className={`px-4 py-2 font-supreme text-sm font-medium rounded-lg ${activeStatus === "included"
                        ? "bg-[#1F2937] text-white"
                        : "bg-gray-200 text-gray-700"
                        }`}
                >
                    Included ({included.length})
                </Button>
                <Button
                    type="button"
                    onClick={() => {
                        setActiveStatus("excluded");
                        setRowSelection({});
                    }}
                    className={`px-4 py-2 font-supreme text-sm font-medium rounded-lg ${activeStatus === "excluded"
                        ? "bg-[#1F2937] text-white"
                        : "bg-gray-200 text-gray-700"
                        }`}
                >
                    Excluded ({excluded.length})
                </Button>
            </div>

            <SchedulePayrollDataTable
                pagination={paginate}
                setPagination={(updater: any) =>
                    setPaginate((prev: any) =>
                        typeof updater === "function" ? updater(prev) : updater
                    )
                }
                columns={scheduleEmployeePayroll}
                data={tableData}
                rowSelection={rowSelection}
                setRowSelection={setRowSelection}
                count={activeStatus === "excluded" ? excluded.length : included.length}
            />

            {tableData.length > 0 && included.length > 1 && (
                <div className="flex justify-center mt-4">
                    <Button
                        type="submit"
                        variant={"default"}
                        className="font-supreme bg-[#1F2937] hover:bg-[#496183] text-center flex items-center gap-2 py-4 h-[50px] w-[318px]"
                        onClick={() => onSubmit}
                    >
                        <CheckCircle2 />
                        Update & Approve
                    </Button>
                </div>
            )}
        </div>
    );
};

export default SchedulePayrollTable;