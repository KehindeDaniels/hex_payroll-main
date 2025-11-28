"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { AddEmployeeTypes } from "@/stores/store.types"
import { AppRoutes } from "@/utils/enums/routes-enums"
import { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, Dot } from "lucide-react"
import Link from "next/link"
import { Checkbox } from "../../ui/checkbox"

export interface Employee extends AddEmployeeTypes {
    id: string;
}

const imageUrls = [
    "/avatar1.svg",
    "/avatar2.svg",
    "/avatar3.svg",
    "/avatar4.svg",
    "/avatar5.svg",
    "/avatar6.svg",
];

export const departmentEmployeesColumn: ColumnDef<Employee>[] = [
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
        size: 42,
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "employee",
        header: ({ column }) => {
            return (
                <button
                    className="text-sm text-[#131313] flex gap-2 tracking-[0.1] items-center px-2"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Employee
                    <ArrowUpDown className="size-3" />
                </button>
            )
        },
        cell: ({ row }) => {
            const { first_name, last_name, id } = row.original;
            const randomImage = imageUrls[Math.floor(Math.random() * imageUrls.length)];

            return (
                <div className="flex items-center gap-2">
                    <Avatar className="size-6">
                        <AvatarImage src={randomImage} alt={`${first_name} ${last_name}`} />
                        <AvatarFallback>{first_name.charAt(0)}{last_name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <Link
                        className="w-full h-full hover:underline cursor-pointer line-clamp-2 text-wrap capitalize"
                        href={`${AppRoutes.EMPLOYEES}/${id}`}>
                        {`${first_name} ${last_name}`}
                    </Link>
                </div>
            );
        },
        size: 155
    },
    {
        accessorKey: "designation",
        header: ({ column }) => {
            return (
                <button
                    className="text-sm text-[#131313] flex gap-2 tracking-[0.1] items-center px-2"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Designation
                    <ArrowUpDown className="size-3" />
                </button>
            )
        },
        cell: ({ row }) => {
            const role = row.original
            return (
                <div className="capitalize  text-nowrap text-ellipsis whitespace-nowrap overflow-hidden">
                    {role.designation}
                </div>
            )
        },
        size: 140
    },
    {
        accessorKey: "status",
        header: ({ column }) => {
            return (
                <button
                    className="text-sm text-[#131313] flex gap-2 tracking-[0.1] items-center px-2"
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
        size: 120,
    },
    {
        accessorKey: "email",
        header: ({ column }) => {
            return (
                <button
                    className="text-sm text-[#131313] flex gap-2 tracking-[0.1] items-center px-2 text-nowrap text-ellipsis whitespace-nowrap overflow-hidden"

                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Email
                    <ArrowUpDown className="size-3" />
                </button>
            )
        },
        size: 180

    },
    {
        accessorKey: "phone_number",
        header: ({ column }) => {
            return (
                <button
                    className="text-sm text-[#131313] flex gap-2 tracking-[0.1] items-center px-2"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Mobile Number
                    <ArrowUpDown className="size-3" />
                </button>
            )
        },
        size: 148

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
    //         const employee = row.original;

    //         return (
    //             <DropdownMenu>
    //                 <DropdownMenuTrigger asChild>
    //                     <Button variant="ghost" className="h-8 w-full p-0">
    //                         <MoreVertical className="h-4 w-4" />
    //                     </Button>
    //                 </DropdownMenuTrigger>
    //                 <DropdownMenuContent align="end" className="bg-white p-2 flex flex-col gap-2 ">
    //                     <DropdownMenuItem className="w-full py-2 px-4 hover:bg-gray-200">
    //                         <Link
    //                             className="w-full h-full"
    //                             href={`${AppRoutes.EMPLOYEES}/${employee.id}`}>
    //                             View
    //                         </Link>
    //                     </DropdownMenuItem>
    //                     <DropdownMenuItem className="w-full py-2 px-4 hover:bg-gray-200">
    //                         <Link
    //                             className="w-full h-full"
    //                             href={`${AppRoutes.EMPLOYEES}/${employee.id}`}>
    //                             Edit
    //                         </Link>
    //                     </DropdownMenuItem>
    //                 </DropdownMenuContent>
    //             </DropdownMenu>
    //         )
    //     },
    //     size: 58
    // },
]
