"use client";

import { ColumnDef, SortingFn } from "@tanstack/react-table";
import { format, parseISO } from "date-fns";
import { ArrowUpDown, Dot } from "lucide-react";


const dateSortingFn: SortingFn<any> = (rowA, rowB, columnId) => {
    const dateA = new Date(rowA.original[columnId]);
    const dateB = new Date(rowB.original[columnId]);
    return dateB.getTime() - dateA.getTime(); // Sort by most recent date first
};

export const transactionColumns: ColumnDef<any>[] = [
    {
        accessorKey: "created_at",
        header: ({ column }) => (
            <button
                className="text-sm flex items-center gap-2"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Date
                <ArrowUpDown className="w-4 h-4" />
            </button>
        ),
        cell: ({ row }) => <span>{format(row.original.created_at, "PPP")}</span>,
        size: 210,
        sortingFn: dateSortingFn, // Custom sorting function
    },
    {
        accessorKey: "time",
        header: ({ column }) => (
            <button
                className="text-sm flex items-center gap-2"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Time
                <ArrowUpDown className="w-4 h-4" />
            </button>
        ),
        cell: ({ row }) => {
            const scheduledAt = row.original.created_at
            const dateObj = parseISO(scheduledAt);
            const time = format(dateObj, "hh:mm a");
            return (
                <span>{time}</span>
            )
        },
        size: 210,
    },
    {
        accessorKey: "specification",
        header: ({ column }) => {
            return (
                <button
                    className="text-sm text-[#131313] flex gap-2 tracking-[0.1] items-center "
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Purpose
                    <ArrowUpDown className="size-3" />
                </button>
            )
        },
        cell: ({ row }) => {
            const specs = row.original.specification;
            let adjusted = specs;

            if (specs === "WALLET_FUNDING") {
                adjusted = "WALLET FUNDING";
            }

            return (
                <span>{adjusted}</span>
            );
        },
        size: 230

    },
    {
        accessorKey: "status",
        header: ({ column }) => (
            <button
                className="text-sm flex items-center gap-2"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Status
                <ArrowUpDown className="w-4 h-4" />
            </button>
        ),
        cell: ({ row }) => {
            const status = row.original.status;

            const statusStyles: Record<string, { bgColor: string; textColor: string; dotColor: string }> = {
                PENDING: { bgColor: "#FEF3C7", textColor: "#F59E0B", dotColor: "#F59E0B" },
                FAILED: { bgColor: "#e45d5d", textColor: "#FFFFFF", dotColor: "#FFFFFF" },
                RETRYING: { bgColor: "#71eef7", textColor: "#299da5", dotColor: "#299da5" },
                REVERSED: { bgColor: "#707472", textColor: "#FFFFFF", dotColor: "#FFFFFF" },
                COMPLETED: { bgColor: "#D1FAE5", textColor: "#10B981", dotColor: "#10B981" },
            };

            const style = statusStyles[status];

            if (!style) return null;

            return (
                <div
                    className={`capitalize bg-[#40a583] flex items-center rounded-full w-fit px-2 py-[2px]`}
                    style={{ backgroundColor: style.bgColor, color: style.textColor }}
                >
                    <Dot
                        className="size-[6px] mr-[7px] rounded-full"
                        style={{ backgroundColor: style.dotColor }}
                    />
                    {status}
                </div>
            );
        },
        size: 170,
    },
    {
        accessorKey: "type",
        header: ({ column }) => (
            <button
                className="text-sm flex items-center gap-2"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Transaction type
                <ArrowUpDown className="w-4 h-4" />
            </button>
        ),
        cell: ({ row }) => {
            const type = row.original.type;

            const statusStyles: Record<string, { bgColor: string; textColor: string; dotColor: string }> = {
                DEBIT: { bgColor: "#e45d5d", textColor: "#FFFFFF", dotColor: "#FFFFFF" },
                CREDIT: { bgColor: "#D1FAE5", textColor: "#10B981", dotColor: "#10B981" },
            };

            const style = statusStyles[type];

            if (!style) return null;

            return (
                <div
                    className={`capitalize bg-[#40a583] flex items-center rounded-full w-fit px-2 py-[2px]`}
                    style={{ backgroundColor: style.bgColor, color: style.textColor }}
                >
                    <Dot
                        className="size-[6px] mr-[7px] rounded-full"
                        style={{ backgroundColor: style.dotColor }}
                    />
                    {type}
                </div>
            );
        },
        size: 250,
    },
    {
        accessorKey: "amount",
        header: ({ column }) => (
            <button
                className="text-sm flex items-center gap-2"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Amount
                <ArrowUpDown className="w-4 h-4" />
            </button>
        ),
        cell: ({ row }) => <span>₦{row.original.amount}</span>,
        size: 180,
    },


];
