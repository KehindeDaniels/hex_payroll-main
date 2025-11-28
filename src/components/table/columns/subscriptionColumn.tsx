"use client";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { ArrowUpDown, Dot, Download, MenuSquare } from "lucide-react";
import { Checkbox } from "../../ui/checkbox";
import { SubscriptionResponse } from "@/app/types";

export const subscriptionColumns: ColumnDef<SubscriptionResponse>[] = [
    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                className="shadow-none"
                checked={
                    table.getIsAllPageRowsSelected() ||
                    (table.getIsSomePageRowsSelected() && "indeterminate")
                }
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Select all"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                className="shadow-none"
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
            />
        ),
        size: 51,
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "invoice",
        header: ({ column }) => {
            return (
                <button
                    className="text-sm text-[#131313] flex gap-2 tracking-[0.1] capitalize items-center "
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Invoice
                    <ArrowUpDown className="size-3" />
                </button>
            );
        },
        size: 228,
    },
    {
        accessorKey: "subscription",
        header: ({ column }) => {
            return (
                <button
                    className="text-sm text-[#131313] flex gap-2 tracking-[0.1] capitalize items-center "
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Subscription
                    <ArrowUpDown className="size-3" />
                </button>
            );
        },
        size: 204,
    },
    {
        accessorKey: "amount",
        header: ({ column }) => {
            return (
                <button
                    className="text-sm text-[#131313] flex gap-2 tracking-[0.1] items-center "

                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Amount
                    <ArrowUpDown className="size-3" />
                </button>
            )
        },
        cell: ({ row }) => {
            const amount = row.original;
            return `N${amount}`;
        },
        size: 185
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
                FAILED: { bgColor: "#FEF3C7", textColor: "#F59E0B", dotColor: "#F59E0B" },
                COMPLETED: { bgColor: "#D1FAE5", textColor: "#10B981", dotColor: "#10B981" },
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
        accessorKey: "date",
        header: ({ column }) => {
            return (
                <button
                    className="text-sm text-[#131313] flex gap-2 tracking-[0.1] items-center "

                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Date
                    <ArrowUpDown className="size-3" />
                </button>
            )
        },
        cell: ({ row }) => {
            const date = row.original.created_at;
            return date ? format(date, "PPP") : "";
        },
        size: 204
    },
    {
        id: "actions",
        header: ({ column }) => {
            return (
                <div className="flex justify-center">
                    <MenuSquare className="size-4" />
                </div>
            );
        },
        cell: ({ row }) => {
            return (
                <Download />
            )
        },
        size: 65,
    },
];
