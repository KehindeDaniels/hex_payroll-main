import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { AppRoutes } from "@/utils/enums/routes-enums";
import { formatCurrency, formatLongNumber } from "@/utils/helpers";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { ArrowUpDown, Dot, Info } from "lucide-react";
import Link from "next/link";

export const employeePayrollColumn: ColumnDef<any>[] = [
    {
        id: "select",
        header: ({ table }) => (
            <input
                type="checkbox"
                className="w-5 h-5 !bg-blue-800 !fill-blue-700"
                checked={table.getIsAllPageRowsSelected()}
                onChange={table.getToggleAllPageRowsSelectedHandler()}
            />
        ),
        cell: ({ row }) => (
            <input
                type="checkbox"
                className="w-5 h-5 !bg-blue-800 !fill-blue-700"
                checked={row.getIsSelected()}
                onChange={row.getToggleSelectedHandler()}
            />
        ),
        size: 50,
    },
    {
        accessorKey: "employee",
        header: ({ column }) => (
            <button
                type="button"
                className="text-sm flex items-center gap-2"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Employee
                <ArrowUpDown className="w-4 h-4" />
            </button>
        ),
        cell: ({ row }) => {
            const { first_name, last_name, id } = row.original.employee
            return (
                <div className="flex items-center gap-2">
                    <Avatar className="size-6">
                        <AvatarFallback className='border'>
                            {first_name?.charAt(0).toUpperCase()}
                            {last_name?.charAt(0).toUpperCase()}
                        </AvatarFallback>
                    </Avatar>{" "}
                    <Link
                        className="w-full h-full hover:underline cursor-pointer line-clamp-2 text-wrap capitalize"
                        href={`${AppRoutes.EMPLOYEES}/${id}`}>
                        {`${first_name} ${last_name}`}
                    </Link>
                </div>
            )
        },
        size: 212,
    },
    {
        accessorKey: "designation",
        header: ({ column }) => (
            <button
                type="button"
                className="text-sm flex items-center gap-2"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Designation
                <ArrowUpDown className="w-4 h-4" />
            </button>
        ),
        cell: ({ row }) => row.original.employee?.designation,
        size: 228,
    },
    {
        accessorKey: "salary",
        header: ({ column }) => (
            <button
                type="button"
                className="text-sm flex items-center gap-2"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Amount Paid
                <ArrowUpDown className="w-4 h-4" />
            </button>
        ),
        cell: ({ row }) =>
            formatCurrency(formatLongNumber(Number(row.original.amount)), "NGN"),
        size: 204,
    },
    {
        accessorKey: "status",
        header: ({ column }) => (
            <button
                type="button"
                className="text-sm flex items-center gap-2"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Status
                <ArrowUpDown className="w-4 h-4" />
            </button>
        ),
        cell: ({ row }) => {
            const status = row.original.status;
            const notes = row.original.notes

            const statusStyles: Record<string, { bgColor: string; textColor: string; dotColor: string }> = {
                PENDING: { bgColor: "#FEF3C7", textColor: "#F59E0B", dotColor: "#F59E0B" },
                EXCLUDED: { bgColor: "black", textColor: "#FFFFFF", dotColor: "#FFFFFF" },
                FAILED: { bgColor: "#e45d5d", textColor: "#FFFFFF", dotColor: "#FFFFFF" },
                PROCESSING: { bgColor: "#707472", textColor: "#FFFFFF", dotColor: "#FFFFFF" },
                PAID: { bgColor: "#D1FAE5", textColor: "#10B981", dotColor: "#10B981" },
            };

            const style = statusStyles[status];

            if (!style) return null;

            return (
                <div className="flex items-center gap-2">
                    <div
                        className={`capitalize flex items-center rounded-full w-fit px-2 py-[2px]`}
                        style={{ backgroundColor: style.bgColor, color: style.textColor }}
                    >
                        <Dot
                            className="size-[6px] mr-[7px] rounded-full"
                            style={{ backgroundColor: style.dotColor }}
                        />
                        {status}
                    </div>

                    {status === "FAILED" &&
                        <Tooltip>
                            <TooltipTrigger>
                                <Info className="size-3 text-[#929292]" />
                            </TooltipTrigger>
                            <TooltipContent className="bg-white text-[#131313] flex flex-col gap-2">
                                <p className='text-sm font-semibold'>Salary payout failed</p>
                                <p className="text-xs text-[#616161]">
                                    {notes}
                                </p>
                            </TooltipContent>
                        </Tooltip>}
                </div>

            );
        },
        size: 197,
    },
    {
        accessorKey: "date_completed",
        header: ({ column }) => (
            <button
                className="text-sm flex items-center gap-2"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Date Completed
                <ArrowUpDown className="w-4 h-4" />
            </button>
        ),
        cell: ({ row }) => <span>{format(row.original.created_at, "PPP")}</span>,
        size: 204,
    },

];
