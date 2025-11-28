"use client"

import { EmployeeResponse } from "@/app/types"
import { AppRoutes } from "@/utils/enums/routes-enums"
import { ColumnDef } from "@tanstack/react-table"
import { format } from "date-fns"
import { ArrowUpDown, Dot, MenuSquare, MoreVertical } from "lucide-react"
import Link from "next/link"
import { Button } from "../../ui/button"
import { Checkbox } from "../../ui/checkbox"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../../ui/dropdown-menu"


export type Subscriptions = {
    id: string
    company_id: string
    name: string
    employee_count: number
    lead_by: string
    leader: EmployeeResponse
    created_at: string
    updated_at: string
}

export const departmentColumns: ColumnDef<Subscriptions>[] = [
    {
        id: "select",
        header: ({ table }) => (
            <div className="flex justify-center items-center gap-2">
                <Checkbox
                    checked={
                        table.getIsAllPageRowsSelected() ||
                        (table.getIsSomePageRowsSelected() && "indeterminate")
                    }
                    onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                    aria-label="Select all"
                />
            </div>
        ),
        cell: ({ row }) => (
            <div className="flex justify-center items-center gap-2">
                <Checkbox
                    checked={row.getIsSelected()}
                    onCheckedChange={(value) => row.toggleSelected(!!value)}
                    aria-label="Select row"
                />
            </div>
        ),
        size: 49,
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "name",
        header: ({ column }) => {
            return (
                <button
                    className="text-sm text-[#131313] flex gap-2 tracking-[0.1] items-center"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Name
                    <ArrowUpDown className="size-3" />
                </button>
            )
        },
        cell: ({ row }) => {
            const { name, id } = row.original;
            return (
                <Link
                    className="w-full h-full hover:underline"
                    href={`${AppRoutes.DEPARTMENT}/${id}`}>
                    {name}
                </Link>
            );
        },
        size: 315
    },
    {
        accessorKey: "employee_count",
        header: ({ column }) => {
            return (
                <button
                    className="text-sm text-[#131313] flex gap-2 tracking-[0.1] items-center "
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Team Members
                    <ArrowUpDown className="size-3" />
                </button>
            )
        },
        size: 187

    },
    {
        accessorKey: "lead_by",
        header: ({ column }) => {
            return (
                <button
                    className="text-sm text-[#131313] flex gap-2 tracking-[0.1] items-center"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Lead
                    <ArrowUpDown className="size-3" />
                </button>
            );
        },
        cell: ({ row }) => {
            const leader = row.original?.leader;

            if (leader === null) {
                return (
                    <div className="bg-destructive flex items-center rounded-full text-white w-fit px-2 py-[2px]">
                        <Dot className="size-[6px] mr-[7px] rounded-full bg-destructive-foreground" />
                        Unassigned
                    </div>
                );
            }

            if (leader) {
                const { first_name, last_name } = leader;
                return (
                    <div className="bg-[#D1FAE5] flex items-center capitalize rounded-full text-[#10B981] w-fit px-2 py-[2px]">
                        <Dot className="size-[6px] mr-[7px] rounded-full bg-[#10B981]" />
                        {`${first_name || ''} ${last_name || ''}`.trim()}
                    </div>
                );
            }
        },
        size: 277,
    },

    {
        accessorKey: "created_at",
        header: ({ column }) => {
            return (
                <button
                    className="text-sm text-[#131313] flex gap-2 tracking-[0.1] items-center "

                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Date Created
                    <ArrowUpDown className="size-3" />
                </button>
            )
        },
        cell: ({ row }) => {
            const created_at = row.original?.created_at;

            return format(new Date(created_at), "MMMM dd, yyyy");
        },
        size: 259
    },
    // {
    //     id: "actions",
    //     header: ({ column }) => {
    //         return (
    //             <div className="flex justify-center">
    //                 <MenuSquare className="size-4" />
    //             </div>
    //         )
    //     },
    //     cell: ({ row }) => {
    //         const department = row.original
    //         return (
    //             <DropdownMenu>
    //                 <DropdownMenuTrigger asChild>
    //                     <Button variant="ghost" className="h-8 w-full p-0">
    //                         <MoreVertical className="h-4 w-4" />
    //                     </Button>
    //                 </DropdownMenuTrigger>
    //                 <DropdownMenuContent align="end" className="bg-white p-2 flex flex-col gap-2">
    //                     <DropdownMenuItem className="w-full py-2 px-4 hover:bg-gray-200">
    //                         <Link
    //                             className="w-full h-full"
    //                             href={`${AppRoutes.DEPARTMENT}/${department.id}`}>
    //                             View
    //                         </Link>
    //                     </DropdownMenuItem>
    //                     <DropdownMenuItem className="w-full py-2 px-4 hover:bg-gray-200">
    //                         <Link
    //                             className="w-full h-full"
    //                             href={`${AppRoutes.DEPARTMENT}/${department.id}`}>
    //                             Edit
    //                         </Link>
    //                     </DropdownMenuItem>
    //                 </DropdownMenuContent>
    //             </DropdownMenu>
    //         )
    //     },
    //     size: 64
    // },
]
