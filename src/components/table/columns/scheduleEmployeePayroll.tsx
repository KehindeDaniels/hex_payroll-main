import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AppRoutes } from "@/utils/enums/routes-enums";
import { formatCurrency, formatLongNumber } from "@/utils/helpers";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { ArrowUpDown, Dot } from "lucide-react";
import Link from "next/link";

export const scheduleEmployeePayroll: ColumnDef<any>[] = [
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
            const { first_name, last_name, id } = row.original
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
        cell: ({ row }) => row.original.designation,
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
        cell: ({ row }) => {
            const amount = row.original.paymentInfo.salary_amount
            return formatCurrency(formatLongNumber(amount), "NGN")
        },
        size: 204,
    },
    {
        accessorKey: "status",
        header: ({ column }) => {
            return (
                <button
                    className="text-sm text-[#131313] flex gap-2 tracking-[0.1] items-center "
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Status
                    <ArrowUpDown className="size-3" />
                </button>
            );
        },
        cell: ({ row }) => {
            const status = row.getValue<string>("status");

            const statusStyles: Record<string, { bgColor: string; textColor: string; dotColor: string }> = {
                INACTIVE: { bgColor: "#FEF3C7", textColor: "#F59E0B", dotColor: "#F59E0B" },
                ACTIVE: { bgColor: "#D1FAE5", textColor: "#10B981", dotColor: "#10B981" },
                ON_LEAVE: { bgColor: "#D1FAE5", textColor: "#10B981", dotColor: "#40346B" },
            };

            const style = statusStyles[status];

            if (!style) return null;

            return (
                <div
                    className={`capitalize flex items-center rounded-full w-fit px-2 py-[2px]`}
                    style={{ backgroundColor: style.bgColor, color: style.textColor }}
                >
                    <Dot
                        className="size-[6px] mr-[7px] rounded-full"
                        style={{ backgroundColor: style.dotColor }}
                    />
                    {status.toLowerCase()}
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
