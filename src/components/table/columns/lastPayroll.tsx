"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Dot, ArrowUpDown, MenuSquare, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const lastPayrollColumns: ColumnDef<any>[] = [
  {
    accessorKey: "employee",
    header: ({ column }) => (
      <button
        className="text-sm flex items-center gap-2"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Employee
        <ArrowUpDown className="w-4 h-4" />
      </button>
    ),
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <Avatar className="w-8 h-8">
          <AvatarImage
            src={row.original.avatar || "/default-avatar.png"}
            alt={row.original.employee}
          />
          <AvatarFallback>{row.original.employee.charAt(0)}</AvatarFallback>
        </Avatar>
        <span>{row.original.employee}</span>
      </div>
    ),
    size: 200,
  },
  {
    accessorKey: "designation",
    header: ({ column }) => (
      <button
        className="text-sm flex items-center gap-2"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Designation
        <ArrowUpDown className="w-4 h-4" />
      </button>
    ),
    cell: ({ row }) => <span>{row.original.designation}</span>,
    size: 150,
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
      const badgeStyles =
        status === "Completed"
          ? "bg-[#D1FAE5] text-[#10B981]"
          : "bg-[#FEF3C7] text-[#F59E0B]";
      return (
        <span
          className={`badge flex items-center p-1 px-2 rounded-full ${badgeStyles}`}
        >
          <Dot className="w-6 h-6 mr-1" />
          {status}
        </span>
      );
    },
    size: 150,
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
    cell: ({ row }) => <span>{row.original.amount}</span>,
    size: 100,
  },
  {
    accessorKey: "dateCompleted",
    header: ({ column }) => (
      <button
        className="text-sm flex items-center gap-2"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Date Completed
        <ArrowUpDown className="w-4 h-4" />
      </button>
    ),
    cell: ({ row }) => <span>{row.original.dateCompleted}</span>,
    size: 150,
  },
  {
    id: "actions",
    header: () => (
      <div className="flex justify-center">
        <MenuSquare className="w-4 h-4" />
      </div>
    ),
    cell: ({ row }) => {
      const data = row.original;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="p-0 w-8 h-8">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-white">
            <DropdownMenuItem>
              <Link href={`/view/${data.id}`}>View</Link>
            </DropdownMenuItem>
            {/* <DropdownMenuItem>
              <Link href={`/edit/${data.id}`}>Edit</Link>
            </DropdownMenuItem> */}
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
    size: 50,
  },
];
